"use client";

import { useActionState } from "react";
import { addContributor } from "@/actions/projects";
import Button from "@/components/ui/Button";
import FormField, { FormMessage } from "@/components/ui/FormField";

export default function AddContributorForm({ projectId }: { projectId: string }) {
  const [state, formAction, isPending] = useActionState(
    addContributor.bind(null, projectId),
    undefined,
  );

  return (
    <form action={formAction} noValidate className="flex flex-col gap-3">
      <FormMessage message={state?.message} success={state?.success} />
      <div className="flex items-end gap-3">
        <div className="flex-1">
          <FormField
            id="add-contributor-email"
            label="Ajouter un contributeur (e-mail)"
            name="email"
            type="email"
            defaultValue={state?.values?.email}
            errors={state?.fieldErrors?.email}
          />
        </div>
        <Button type="submit" variant="outline" disabled={isPending} className="h-[53px]">
          {isPending ? "Ajout…" : "Ajouter"}
        </Button>
      </div>
    </form>
  );
}
