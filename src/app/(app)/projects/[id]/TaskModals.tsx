"use client";

import clsx from "clsx";
import { useState } from "react";
import { createTask, updateTask } from "@/actions/tasks";
import { buttonStyles } from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import type { Task, User } from "@/types/api";
import TaskForm from "./TaskForm";

type CreateTaskModalProps = {
  projectId: string;
  members: User[];
};

export function CreateTaskModal({ projectId, members }: CreateTaskModalProps) {
  return (
    <Modal
      triggerLabel="Créer une tâche"
      triggerClassName={buttonStyles("primary")}
      title="Créer une tâche"
    >
      {(close) => (
        <TaskForm
          action={createTask.bind(null, projectId)}
          members={members}
          submitLabel="+ Ajouter une tâche"
          onSuccess={close}
        />
      )}
    </Modal>
  );
}

// Contenu de la modale de génération : zone de description, comme dans la maquette.
// La génération n'est pas branchée dans cette version : l'envoi affiche un message d'information.
function GenerateTasksForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex min-h-[320px] flex-col justify-between gap-8">
      {/* Zone annoncée par les lecteurs d'écran : présente dès l'ouverture, remplie à l'envoi */}
      <div role="status">
        {submitted && (
          <p className="rounded-[4px] bg-info-light px-4 py-3 text-sm text-grey-800">
            La génération automatique de tâches sera disponible prochainement. En attendant,
            utilisez le bouton « Créer une tâche ».
          </p>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-3 rounded-full bg-grey-50 py-2 pr-2 pl-6 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-dark"
      >
        <label htmlFor="generate-description" className="sr-only">
          Décrivez les tâches que vous souhaitez ajouter
        </label>
        <input
          id="generate-description"
          name="description"
          placeholder="Décrivez les tâches que vous souhaitez ajouter..."
          className="min-w-0 flex-1 bg-transparent text-sm text-grey-950 outline-none placeholder:text-grey-600"
        />
        <button
          type="submit"
          aria-label="Générer les tâches"
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-text text-white hover:bg-grey-950"
        >
          <Icon name="sparkle" size={16} />
        </button>
      </form>
    </div>
  );
}

// Bouton "IA" de la page projet et sa modale (maquette « Modale création de tâche IA »)
export function GenerateTasksModal() {
  return (
    <Modal
      triggerLabel={
        <>
          <Icon name="sparkle" size={18} />
          IA
        </>
      }
      triggerAriaLabel="IA : générer des tâches automatiquement"
      triggerClassName={clsx(buttonStyles("primary"), "bg-brand-text hover:bg-grey-950")}
      title={
        <span className="flex items-center gap-2">
          <Icon name="sparkle" size={22} className="text-brand" />
          Créer une tâche
        </span>
      }
    >
      {() => <GenerateTasksForm />}
    </Modal>
  );
}

type EditTaskModalProps = CreateTaskModalProps & {
  task: Task;
};

export function EditTaskModal({ projectId, members, task }: EditTaskModalProps) {
  return (
    <Modal
      triggerLabel={
        <>
          <Icon name="pencil" size={14} />
          Modifier
        </>
      }
      triggerAriaLabel={`Modifier la tâche ${task.title}`}
      triggerClassName="flex items-center gap-1.5 rounded text-xs text-grey-600 hover:text-grey-950 focus-visible:outline-2 focus-visible:outline-brand-dark"
      title="Modifier"
    >
      {(close) => (
        <TaskForm
          action={updateTask.bind(null, projectId, task.id)}
          members={members}
          task={task}
          submitLabel="Enregistrer"
          onSuccess={close}
        />
      )}
    </Modal>
  );
}
