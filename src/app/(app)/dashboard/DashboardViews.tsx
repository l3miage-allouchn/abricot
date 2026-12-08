import Link from "next/link";
import SearchInput from "@/components/ui/SearchInput";
import { formatDate } from "@/lib/format";
import {
  compareByUrgency,
  isDueThisMonth,
  sortByUrgency,
  STATUS_LABELS,
  VISIBLE_STATUSES,
} from "@/lib/tasks";
import type { Project, Task } from "@/types/api";
import TaskCard from "./TaskCard";

const panelStyles = "rounded-[10px] border border-grey-200 bg-white px-6 py-10 md:px-[59px]";

// Vue 1 : tâches assignées, les plus urgentes d'abord
export function TaskListView({ tasks, query }: { tasks: Task[]; query: string }) {
  return (
    <section aria-labelledby="list-title" className={panelStyles}>
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <h2 id="list-title" className="text-lg font-semibold text-grey-950">
            Mes tâches assignées
          </h2>
          <p className="text-base text-grey-600">Par ordre de priorité</p>
        </div>
        {/* Formulaire GET : la recherche est placée dans l'URL (?q=…) */}
        <form method="get" role="search" className="w-full md:w-[357px]">
          <SearchInput id="dashboard-search" label="Rechercher une tâche" defaultValue={query} />
        </form>
      </div>

      {tasks.length === 0 ? (
        <p className="text-grey-600">Aucune tâche.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {sortByUrgency(tasks).map((task) => (
            <li key={task.id}>
              <TaskCard task={task} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

// Vue 2 : Kanban des tâches dont l'échéance tombe ce mois-ci, regroupées par statut
export function KanbanView({ tasks }: { tasks: Task[] }) {
  const monthTasks = tasks.filter((task) => isDueThisMonth(task));
  const monthLabel = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" }).format(
    new Date(),
  );

  return (
    <section aria-labelledby="kanban-title" className="flex flex-col gap-6">
      <h2 id="kanban-title" className="text-lg font-semibold text-grey-950">
        Tâches du mois <span className="font-normal text-grey-600">({monthLabel})</span>
      </h2>
      <div className="grid gap-6 lg:grid-cols-3">
        {VISIBLE_STATUSES.map((status) => {
          const columnTasks = sortByUrgency(monthTasks.filter((task) => task.status === status));
          return (
            <section
              key={status}
              aria-labelledby={`column-${status}`}
              className="flex flex-col gap-8 rounded-[10px] border border-brand-light bg-white p-6"
            >
              <h3 id={`column-${status}`} className="flex items-center gap-2 text-lg text-grey-950">
                {STATUS_LABELS[status]}
                <span className="rounded-full bg-grey-200 px-3 py-0.5 text-sm text-grey-800">
                  {columnTasks.length}
                  <span className="sr-only"> tâche(s)</span>
                </span>
              </h3>
              {columnTasks.length === 0 ? (
                <p className="text-sm text-grey-600">Aucune tâche ce mois-ci.</p>
              ) : (
                <ul className="flex flex-col gap-4">
                  {columnTasks.map((task) => (
                    <li key={task.id}>
                      <TaskCard task={task} layout="column" />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </section>
  );
}

// Vue 3 : projets où j'ai des tâches, triés selon leur tâche la plus urgente
export function ProjectsView({ projects }: { projects: Project[] }) {
  const projectsWithUrgency = projects
    .map((project) => ({ project, mostUrgent: sortByUrgency(project.tasks ?? [])[0] }))
    .sort((a, b) => {
      if (!a.mostUrgent || !b.mostUrgent) return a.mostUrgent ? -1 : 1;
      return compareByUrgency(a.mostUrgent, b.mostUrgent);
    });

  return (
    <section aria-labelledby="projects-title" className={panelStyles}>
      <div className="mb-10 flex flex-col gap-2">
        <h2 id="projects-title" className="text-lg font-semibold text-grey-950">
          Mes projets en cours
        </h2>
        <p className="text-base text-grey-600">Les plus urgents d&apos;abord</p>
      </div>

      {projectsWithUrgency.length === 0 ? (
        <p className="text-grey-600">Aucun projet avec des tâches assignées.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {projectsWithUrgency.map(({ project, mostUrgent }) => (
            <li key={project.id}>
              <article className="flex flex-col gap-2 rounded-[10px] border border-grey-200 px-6 py-6 md:px-10">
                <h3 className="text-lg">
                  <Link
                    href={`/projects/${project.id}`}
                    className="text-grey-950 hover:text-brand-text hover:underline focus-visible:outline-2 focus-visible:outline-brand-dark"
                  >
                    {project.name}
                  </Link>
                </h3>
                <p className="text-sm text-grey-600">
                  {project.tasks?.length ?? 0} tâche(s) assignée(s)
                </p>
                {mostUrgent && (
                  <p className="text-sm text-grey-800">
                    Plus urgente : {mostUrgent.title} ({STATUS_LABELS[mostUrgent.status]}
                    {mostUrgent.dueDate && `, échéance ${formatDate(mostUrgent.dueDate)}`})
                  </p>
                )}
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
