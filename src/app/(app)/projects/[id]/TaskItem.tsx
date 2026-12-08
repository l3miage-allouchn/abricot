import Icon from "@/components/ui/Icon";
import Tag, { StatusTag } from "@/components/ui/Tag";
import UserIcon from "@/components/ui/UserIcon";
import { formatDate, getDisplayName } from "@/lib/format";
import { PRIORITY_LABELS } from "@/lib/tasks";
import type { Task, User } from "@/types/api";
import CommentForm from "./CommentForm";
import DeleteTaskButton from "./DeleteTaskButton";
import { EditTaskModal } from "./TaskModals";

type TaskItemProps = {
  task: Task;
  projectId: string;
  members: User[];
  currentUser: User;
};

// Date et heure d'un commentaire : "23 mars, 11:20"
const commentDate = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
});

// Une tâche de la liste du projet, avec ses commentaires dépliables
export default function TaskItem({ task, projectId, members, currentUser }: TaskItemProps) {
  const comments = task.comments ?? [];

  return (
    <article className="flex flex-col gap-6 rounded-[10px] border border-grey-200 bg-white px-6 py-6 md:px-10">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg text-grey-950">{task.title}</h3>
          <StatusTag status={task.status} />
          <Tag color="grey" className="text-xs">
            <span className="sr-only">Priorité :</span> {PRIORITY_LABELS[task.priority]}
          </Tag>
        </div>
        {task.description && <p className="text-sm text-grey-600">{task.description}</p>}
      </div>

      <dl className="flex flex-col gap-4 text-xs text-grey-600">
        {task.dueDate && (
          <div className="flex items-center gap-2">
            <dt>Échéance :</dt>
            <dd className="flex items-center gap-1.5 text-grey-950">
              <Icon name="calendar" size={14} />
              <time dateTime={task.dueDate}>{formatDate(task.dueDate)}</time>
            </dd>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <dt>Assigné à :</dt>
          <dd className="flex flex-wrap items-center gap-2">
            {task.assignees?.length
              ? task.assignees.map((assignee) => (
                  <span key={assignee.id} className="flex items-center gap-1">
                    <UserIcon user={assignee.user} />
                    <Tag color="grey">{getDisplayName(assignee.user)}</Tag>
                  </span>
                ))
              : "personne"}
          </dd>
        </div>
      </dl>

      <div className="flex items-center gap-3">
        <DeleteTaskButton projectId={projectId} taskId={task.id} taskTitle={task.title} />
        <span aria-hidden="true" className="text-xs text-grey-400">
          |
        </span>
        <EditTaskModal projectId={projectId} members={members} task={task} />
      </div>

      {/* <details> : élément natif dépliable, accessible au clavier sans JavaScript */}
      <details className="group border-t border-grey-200 pt-6">
        <summary className="flex cursor-pointer list-none items-center justify-between rounded text-sm text-grey-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark [&::-webkit-details-marker]:hidden">
          Commentaires ({comments.length})
          <Icon
            name="chevronDown"
            size={18}
            className="transition-transform group-open:rotate-180"
          />
        </summary>

        <div className="mt-6 flex flex-col gap-4">
          {comments.length > 0 && (
            <ul className="flex flex-col gap-4">
              {comments.map((comment) => (
                <li key={comment.id} className="flex gap-3">
                  <UserIcon user={comment.author} />
                  <div className="flex-1 rounded-[10px] bg-grey-100 px-4 py-3">
                    <p className="flex flex-wrap justify-between gap-2 text-sm text-grey-950">
                      {getDisplayName(comment.author)}
                      <time dateTime={comment.createdAt} className="text-xs text-grey-600">
                        {commentDate.format(new Date(comment.createdAt))}
                      </time>
                    </p>
                    <p className="mt-2 text-xs text-grey-950">{comment.content}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <CommentForm projectId={projectId} taskId={task.id} currentUser={currentUser} />
        </div>
      </details>
    </article>
  );
}
