"use client";

import { useActionState } from "react";
import { createProject } from "@/actions/projects";
import Button, { buttonStyles } from "@/components/ui/Button";
import FormField, { FormMessage } from "@/components/ui/FormField";
import Modal from "@/components/ui/Modal";

function CreateProjectForm() {
  const [state, formAction, isPending] = useActionState(createProject, undefined);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6">
      <FormMessage message={state?.message} />

      <FormField
        label="Titre"
        name="name"
        defaultValue={state?.values?.name}
        errors={state?.fieldErrors?.name}
      />
      <FormField
        label="Description"
        name="description"
        multiline
        required={false}
        defaultValue={state?.values?.description}
        errors={state?.fieldErrors?.description}
      />
      <FormField
        label="Contributeurs"
        name="contributors"
        required={false}
        hint="Adresses e-mail séparées par des virgules"
        defaultValue={state?.values?.contributors}
        errors={state?.fieldErrors?.contributors}
      />

      <Button type="submit" disabled={isPending} className="mt-4 self-start">
        {isPending ? "Création…" : "Ajouter un projet"}
      </Button>
    </form>
  );
}

export default function CreateProjectModal() {
  // Après la création, l'action redirige vers le nouveau projet : la modale disparaît d'elle-même
  return (
    <Modal
      triggerLabel="+ Créer un projet"
      triggerClassName={buttonStyles("primary")}
      title="Créer un projet"
    >
      {() => <CreateProjectForm />}
    </Modal>
  );
}
