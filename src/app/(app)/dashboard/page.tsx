import type { Metadata } from "next";
import PageHeader, { PageContainer } from "@/components/layout/PageHeader";
import CreateProjectModal from "@/components/projects/CreateProjectModal";
import ViewChips from "@/components/ui/ViewChips";
import { apiRequest } from "@/lib/api";
import { getDisplayName } from "@/lib/format";
import { getCurrentUser } from "@/lib/session";
import { filterTasks } from "@/lib/tasks";
import type { Project, Task } from "@/types/api";
import { KanbanView, ProjectsView, TaskListView } from "./DashboardViews";

export const metadata: Metadata = { title: "Tableau de bord" };

const VIEWS = [
  { id: "list", label: "Liste", icon: "list" },
  { id: "kanban", label: "Kanban", icon: "kanban" },
  { id: "projects", label: "Projets", icon: "folder" },
] as const;

type ViewId = (typeof VIEWS)[number]["id"];

export default async function DashboardPage({ searchParams }: PageProps<"/dashboard">) {
  // Vue choisie et recherche, lues dans l'URL (?view=kanban&q=api)
  const params = (await searchParams) as { view?: string; q?: string };
  const view: ViewId = VIEWS.some((v) => v.id === params.view) ? (params.view as ViewId) : "list";
  const query = params.q ?? "";

  // Les trois appels sont lancés en parallèle
  const [user, { tasks }, { projects }] = await Promise.all([
    getCurrentUser(),
    apiRequest<{ tasks: Task[] }>("/dashboard/assigned-tasks"),
    apiRequest<{ projects: Project[] }>("/dashboard/projects-with-tasks"),
  ]);
  const visibleTasks = filterTasks(tasks, undefined, query);

  return (
    <PageContainer>
      <PageHeader
        title="Tableau de bord"
        subtitle={`Bonjour ${getDisplayName(user)}, voici un aperçu de vos projets et tâches`}
        actions={<CreateProjectModal />}
      />

      <ViewChips
        label="Choix de la vue"
        activeId={view}
        chips={VIEWS.map((item) => ({ ...item, href: { query: { view: item.id } } }))}
      />

      {view === "list" && <TaskListView tasks={visibleTasks} query={query} />}
      {view === "kanban" && <KanbanView tasks={tasks} />}
      {view === "projects" && <ProjectsView projects={projects} />}
    </PageContainer>
  );
}
