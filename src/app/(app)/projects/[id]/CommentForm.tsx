"use client";

import { useActionState } from "react";
import { addComment } from "@/actions/tasks";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import UserIcon from "@/components/ui/UserIcon";
import type { User } from "@/types/api";

type CommentFormProps = {
  projectId: string;
  taskId: string;
  currentUser: User;
};

export default function CommentForm({ projectId, taskId, currentUser }: CommentFormProps) {
  const [state, formAction, isPending] = useActionState(
    addComment.bind(null, projectId, taskId),
    undefined,
  );

  return (
    <form action={formAction} noValidate className="flex flex-col gap-4">
      <div className="flex gap-3">
        <UserIcon user={currentUser} highlighted />
        <div className="flex-1">
          <FormField
            id={`comment-${taskId}`}
            label="Ajouter un commentaire"
            hideLabel
            placeholder="Ajouter un commentaire…"
            name="content"
            multiline
            defaultValue={state?.success ? "" : state?.values?.content}
            errors={state?.fieldErrors?.content}
          />
        </div>
      </div>
      <Button type="submit" disabled={isPending} className="self-end">
        {isPending ? "Envoi…" : "Envoyer"}
      </Button>
    </form>
  );
}
