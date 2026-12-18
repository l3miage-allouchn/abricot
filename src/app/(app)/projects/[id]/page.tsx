import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/PageHeader";
import { buttonStyles } from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Tag from "@/components/ui/Tag";
import UserIcon from "@/components/ui/UserIcon";
import ViewChips from "@/components/ui/ViewChips";
import { ApiError, apiRequest } from "@/lib/api";
import { getDisplayName } from "@/lib/format";
import { getCurrentUser } from "@/lib/session";
import { filterTasks, sortByUrgency } from "@/lib/tasks";
import type { Project, Task } from "@/types/api";
import EditProjectModal from "./EditProjectModal";
import TaskFilters from "./TaskFilters";
import TaskItem from "./TaskItem";
import { CreateTaskModal, GenerateTasksModal } from "./TaskModals";

export const metadata: Metadata = { title: "Projet" };

// Renvoie le projet, ou null si l'utilisateur n'en est pas membre (403)
async function getProject(id: string): Promise<Project | null> {
  try {
    const { project } = await apiRequest<{ project: Project }>(`/projects/${id}`);
    // L'API accepte d'ajouter le propriétaire comme contributeur : on évite de l'afficher deux fois
    return {
      ...project,
      members: project.members.filter((member) => member.user.id !== project.ownerId),
    };
  } catch (error) {
    if (error instanceof ApiError && error.status === 403) return null;
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) notFound();
    throw error;
  }
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

// Regroupe les tâches par jour d'échéance (ordre chronologique), les tâches sans échéance à la fin
function groupByDueDate(tasks: Task[]) {
  const dayFormat = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const groups = new Map<string, Task[]>();
  for (const task of tasks) {
    const key = task.dueDate ? task.dueDate.slice(0, 10) : "sans-echeance";
    groups.set(key, [...(groups.get(key) ?? []), task]);
  }
  return [...groups.entries()]
    .sort(([a], [b]) =>
      a === "sans-echeance" ? 1 : b === "sans-echeance" ? -1 : a.localeCompare(b),
    )
    .map(([key, dayTasks]) => ({
      key,
      label:
        key === "sans-echeance" ? "Sans échéance" : capitalize(dayFormat.format(new Date(key))),
      tasks: dayTasks,
    }));
}

// Bouton carré "retour" de la maquette (Icon button)
function BackLink() {
  return (
    <Link
      href="/projects"
      aria-label="Retour à mes projets"
      className="flex size-[57px] shrink-0 items-center justify-center rounded-[10px] border border-grey-200 bg-white text-grey-950 hover:border-grey-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
    >
      <Icon name="back" size={18} />
    </Link>
  );
}

export default async function ProjectPage({ params, searchParams }: PageProps<"/projects/[id]">) {
  const { id } = await params;
  // Critères du filtre et vue, lus dans l'URL (?status=TODO&q=api&view=calendar)
  const { status, q, view } = (await searchParams) as {
    status?: string;
    q?: string;
    view?: string;
  };
  const isCalendar = view === "calendar";
  // Filtres actifs uniquement, pour ne pas ajouter de paramètres vides à l'URL
  const filterQuery = { ...(status && { status }), ...(q && { q }) };

  const [project, user] = await Promise.all([getProject(id), getCurrentUser()]);

  // Ni administrateur ni contributeur : aucun accès au projet
  if (!project) {
    return (
      <PageContainer>
        <div className="flex flex-col items-start gap-6">
          <h1 className="font-heading text-2xl font-semibold text-grey-800">Accès refusé</h1>
          <p className="text-grey-600">Vous ne faites pas partie de ce projet.</p>
          <Link href="/projects" className={buttonStyles("primary")}>
            Retour à mes projets
          </Link>
        </div>
      </PageContainer>
    );
  }

  // Cette route renvoie les tâches avec leurs assignés et leurs commentaires
  const { tasks } = await apiRequest<{ tasks: Task[] }>(`/projects/${id}/tasks`);
  const visibleTasks = sortByUrgency(filterTasks(tasks, status, q));

  // L'API renvoie le rôle de l'utilisateur ; seul le propriétaire peut supprimer le projet
  const isAdmin = project.userRole === "ADMIN";
  const isOwner = project.ownerId === user.id;
  // Personnes à qui une tâche peut être assignée : propriétaire + membres
  const members = [project.owner, ...project.members.map((member) => member.user)];

  return (
    <PageContainer>
      {/* En-tête : retour, nom, lien "Modifier" (admins), description et bouton de création */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex gap-4">
          <BackLink />
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-baseline gap-3.5">
              <h1 className="font-heading text-2xl font-semibold text-grey-800">{project.name}</h1>
              {isAdmin && <EditProjectModal project={project} canDelete={isOwner} />}
            </div>
            {project.description && <p className="text-lg text-grey-600">{project.description}</p>}
          </div>
        </div>
        {/* Admins et contributeurs peuvent créer des tâches */}
        <div className="flex gap-3">
          <CreateTaskModal projectId={project.id} members={members} />
          <GenerateTasksModal />
        </div>
      </div>

      <section
        aria-labelledby="contributors-title"
        className="flex flex-col gap-4 rounded-[10px] bg-grey-100 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-[50px]"
      >
        <h2 id="contributors-title" className="flex items-baseline gap-2 text-lg text-grey-950">
          {/* grey-800 : le gris clair n'atteint pas 4,5:1 sur le fond grey-100 du bandeau */}
          Contributeurs{" "}
          <span className="text-base text-grey-800">
            {members.length} personne{members.length > 1 ? "s" : ""}
          </span>
        </h2>
        <ul className="flex flex-wrap items-center gap-2">
          <li className="flex items-center gap-1">
            <UserIcon user={project.owner} highlighted />
            <Tag color="brand">Propriétaire</Tag>
            <span className="sr-only">: {getDisplayName(project.owner)}</span>
          </li>
          {project.members.map((member) => (
            <li key={member.id} className="flex items-center gap-1">
              <UserIcon user={member.user} />
              <Tag color="grey">{getDisplayName(member.user)}</Tag>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="tasks-title"
        className="flex flex-col gap-10 rounded-[10px] border border-grey-200 bg-white px-6 py-10 md:px-[59px]"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2">
            <h2 id="tasks-title" className="text-lg font-semibold text-grey-950">
              Tâches
            </h2>
            <p className="text-base text-grey-600">
              {isCalendar ? "Par date d'échéance" : "Par ordre de priorité"}
            </p>
          </div>
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
            {/* Les filtres en cours sont conservés quand on change de vue */}
            <ViewChips
              label="Affichage des tâches"
              activeId={isCalendar ? "calendar" : "list"}
              chips={[
                { id: "list", label: "Liste", icon: "list", href: { query: filterQuery } },
                {
                  id: "calendar",
                  label: "Calendrier",
                  icon: "calendar",
                  href: { query: { ...filterQuery, view: "calendar" } },
                },
              ]}
            />
            <TaskFilters status={status} query={q} view={isCalendar ? "calendar" : undefined} />
          </div>
        </div>

        {/* aria-live : le nombre de résultats est annoncé après un filtrage */}
        <p aria-live="polite" className="sr-only">
          {visibleTasks.length} tâche{visibleTasks.length > 1 ? "s" : ""} affichée
          {visibleTasks.length > 1 ? "s" : ""}
        </p>

        {visibleTasks.length === 0 ? (
          <p className="text-grey-600">Aucune tâche ne correspond.</p>
        ) : isCalendar ? (
          // Vue calendrier : tâches regroupées par jour d'échéance, du plus proche au plus lointain
          <div className="flex flex-col gap-8 md:px-10">
            {groupByDueDate(visibleTasks).map(({ key, label, tasks: dayTasks }) => (
              <section key={key} aria-labelledby={`day-${key}`} className="flex flex-col gap-4">
                <h3
                  id={`day-${key}`}
                  className="flex items-center gap-2 border-b border-grey-200 pb-2 text-base font-semibold text-grey-950"
                >
                  <Icon name="calendar" size={16} className="text-brand-text" />
                  {label}
                </h3>
                <ul className="flex flex-col gap-4">
                  {dayTasks.map((task) => (
                    <li key={task.id}>
                      <TaskItem
                        task={task}
                        projectId={project.id}
                        members={members}
                        currentUser={user}
                      />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ) : (
          <ul className="flex flex-col gap-4 md:px-10">
            {visibleTasks.map((task) => (
              <li key={task.id}>
                <TaskItem task={task} projectId={project.id} members={members} currentUser={user} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </PageContainer>
  );
}
