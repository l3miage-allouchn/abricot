import clsx from "clsx";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { StatusTag } from "@/components/ui/Tag";
import { formatDate } from "@/lib/format";
import type { Task } from "@/types/api";

type TaskCardProps = {
  task: Task;
  layout?: "row" | "column"; // "row" pour la liste, "column" pour les colonnes du Kanban
};

// Carte d'une tâche assignée (tableau de bord)
export default function TaskCard({ task, layout = "row" }: TaskCardProps) {
  return (
    <article className="flex flex-col gap-2 rounded-[10px] border border-grey-200 bg-white px-6 py-6 md:px-10">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg text-grey-950">{task.title}</h3>
        <StatusTag status={task.status} />
      </div>
      {task.description && <p className="text-sm text-grey-600">{task.description}</p>}

      <div
        className={clsx(
          "mt-4 flex gap-6",
          layout === "row" ? "flex-col sm:flex-row sm:items-end sm:justify-between" : "flex-col",
        )}
      >
        <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-grey-600">
          {task.project && (
            <li className="flex items-center gap-1.5">
              <Icon name="folder" size={14} />
              <span className="sr-only">Projet :</span>
              {task.project.name}
            </li>
          )}
          {task.dueDate && (
            <li className="flex items-center gap-1.5 sm:before:mr-1.5 sm:before:content-['|']">
              <Icon name="calendar" size={14} />
              <span className="sr-only">Échéance :</span>
              <time dateTime={task.dueDate}>{formatDate(task.dueDate)}</time>
            </li>
          )}
          <li className="flex items-center gap-1.5 sm:before:mr-1.5 sm:before:content-['|']">
            <Icon name="comment" size={14} />
            {task.comments?.length ?? 0}
            <span className="sr-only">commentaire(s)</span>
          </li>
        </ul>

        {task.project && (
          <Link
            href={`/projects/${task.project.id}`}
            aria-label={`Voir la tâche ${task.title}`}
            className={buttonStyles("primary", "w-[121px] shrink-0")}
          >
            Voir
          </Link>
        )}
      </div>
    </article>
  );
}
