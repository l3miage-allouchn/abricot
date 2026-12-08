"use client";

import { deleteTask } from "@/actions/tasks";
import Icon from "@/components/ui/Icon";

type DeleteTaskButtonProps = {
  projectId: string;
  taskId: string;
  taskTitle: string;
};

export default function DeleteTaskButton({ projectId, taskId, taskTitle }: DeleteTaskButtonProps) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (!window.confirm(`Supprimer la tâche « ${taskTitle} » ?`)) event.preventDefault();
  };

  return (
    <form action={deleteTask.bind(null, projectId, taskId)} onSubmit={handleSubmit}>
      <button
        type="submit"
        aria-label={`Supprimer la tâche ${taskTitle}`}
        className="flex items-center gap-1.5 rounded text-xs text-grey-600 hover:text-error-text focus-visible:outline-2 focus-visible:outline-brand-dark"
      >
        <Icon name="trash" size={14} />
        Supprimer
      </button>
    </form>
  );
}
