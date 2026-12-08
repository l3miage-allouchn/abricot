"use client";

import { deleteProject } from "@/actions/projects";
import Icon from "@/components/ui/Icon";

export default function DeleteProjectButton({ projectId }: { projectId: string }) {
  // Demande une confirmation avant une action irréversible
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (!window.confirm("Supprimer définitivement ce projet et toutes ses tâches ?")) {
      event.preventDefault();
    }
  };

  return (
    <form
      action={deleteProject.bind(null, projectId)}
      onSubmit={handleSubmit}
      className="border-t border-grey-200 pt-6"
    >
      <button
        type="submit"
        className="flex items-center gap-2 rounded text-sm text-error-text hover:underline focus-visible:outline-2 focus-visible:outline-brand-dark"
      >
        <Icon name="trash" size={16} />
        Supprimer le projet
      </button>
    </form>
  );
}
