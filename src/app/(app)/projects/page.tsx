import type { Metadata } from "next";
import PageHeader, { PageContainer } from "@/components/layout/PageHeader";
import CreateProjectModal from "@/components/projects/CreateProjectModal";
import ProjectCard from "@/components/projects/ProjectCard";
import { apiRequest } from "@/lib/api";
import type { Project, Task } from "@/types/api";

export const metadata: Metadata = { title: "Projets" };

export default async function ProjectsPage() {
  // L'API renvoie les projets dont je suis propriétaire ou membre
  const { projects } = await apiRequest<{ projects: Project[] }>("/projects");

  // La liste ne contient pas le statut des tâches : on les charge en parallèle pour la progression
  const tasksByProject = await Promise.all(
    projects.map((project) =>
      apiRequest<{ tasks: Task[] }>(`/projects/${project.id}/tasks`).then(({ tasks }) => tasks),
    ),
  );

  return (
    <PageContainer>
      <PageHeader
        title="Mes projets"
        subtitle="Gérez vos projets"
        actions={<CreateProjectModal />}
      />

      {projects.length === 0 ? (
        <p className="text-grey-600">Vous n&apos;avez encore aucun projet.</p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const tasks = tasksByProject[index];
            return (
              <li key={project.id}>
                <ProjectCard
                  project={project}
                  totalCount={tasks.length}
                  doneCount={tasks.filter((task) => task.status === "DONE").length}
                />
              </li>
            );
          })}
        </ul>
      )}
    </PageContainer>
  );
}
