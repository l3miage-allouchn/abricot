"use client";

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
