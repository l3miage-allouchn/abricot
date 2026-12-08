"use client";

import { useActionState, useEffect } from "react";
import { removeContributor, updateProject } from "@/actions/projects";
import Button from "@/components/ui/Button";
import FormField, { FormMessage } from "@/components/ui/FormField";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Tag from "@/components/ui/Tag";
import UserIcon from "@/components/ui/UserIcon";
import { getDisplayName } from "@/lib/format";
import type { Project } from "@/types/api";
import AddContributorForm from "./AddContributorForm";
import DeleteProjectButton from "./DeleteProjectButton";

type EditProjectFormProps = {
  project: Project;
  onSuccess: () => void;
};

function EditProjectForm({ project, onSuccess }: EditProjectFormProps) {
  const [state, formAction, isPending] = useActionState(
    updateProject.bind(null, project.id),
    undefined,
  );

  // Ferme la modale une fois l'enregistrement réussi
  useEffect(() => {
    if (state?.success) onSuccess();
  }, [state, onSuccess]);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6">
      {!state?.success && <FormMessage message={state?.message} />}
      <FormField
        label="Titre"
        name="name"
        defaultValue={state?.values?.name ?? project.name}
        errors={state?.fieldErrors?.name}
      />
      <FormField
        label="Description"
        name="description"
        multiline
        required={false}
        defaultValue={state?.values?.description ?? project.description ?? ""}
        errors={state?.fieldErrors?.description}
      />
      <Button type="submit" disabled={isPending} className="self-start">
        {isPending ? "Enregistrement…" : "Enregistrer"}
      </Button>
    </form>
  );
}

// Gestion des contributeurs : liste avec bouton de retrait, puis ajout par e-mail
function ContributorsManager({ project }: { project: Project }) {
  return (
    <section aria-labelledby="manage-contributors-title" className="flex flex-col gap-4">
      <h3 id="manage-contributors-title" className="text-sm text-grey-950">
        Contributeurs
      </h3>
      <ul className="flex flex-col gap-2">
        <li className="flex items-center gap-2">
          <UserIcon user={project.owner} highlighted />
          <span className="text-sm">{getDisplayName(project.owner)}</span>
          <Tag color="brand">Propriétaire</Tag>
        </li>
        {project.members.map((member) => (
          <li key={member.id} className="flex items-center gap-2">
            <UserIcon user={member.user} />
            <span className="text-sm">{getDisplayName(member.user)}</span>
            <form
              action={removeContributor.bind(null, project.id, member.user.id)}
              className="ml-auto"
            >
              <button
                type="submit"
                aria-label={`Retirer ${getDisplayName(member.user)} du projet`}
                className="flex items-center gap-1 rounded p-1 text-xs text-grey-600 hover:text-error-text focus-visible:outline-2 focus-visible:outline-brand-dark"
              >
                <Icon name="trash" size={14} />
                Retirer
              </button>
            </form>
          </li>
        ))}
      </ul>
      <AddContributorForm projectId={project.id} />
    </section>
  );
}

type EditProjectModalProps = {
  project: Project;
  canDelete: boolean; // seul le propriétaire peut supprimer le projet
};

export default function EditProjectModal({ project, canDelete }: EditProjectModalProps) {
  return (
    <Modal
      triggerLabel="Modifier"
      triggerAriaLabel="Modifier le projet"
      triggerClassName="text-sm text-brand-text underline underline-offset-2 hover:text-grey-950 focus-visible:outline-2 focus-visible:outline-brand-dark"
      title="Modifier un projet"
    >
      {(close) => (
        <div className="flex flex-col gap-10">
          <EditProjectForm project={project} onSuccess={close} />
          <ContributorsManager project={project} />
          {canDelete && <DeleteProjectButton projectId={project.id} />}
        </div>
      )}
    </Modal>
  );
}
