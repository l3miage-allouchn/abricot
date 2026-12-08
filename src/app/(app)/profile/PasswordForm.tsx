"use client";

import { useActionState } from "react";
import { updatePassword } from "@/actions/profile";
import Button from "@/components/ui/Button";
import FormField, { FormMessage } from "@/components/ui/FormField";

export default function PasswordForm() {
  const [state, formAction, isPending] = useActionState(updatePassword, undefined);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6">
      <FormMessage message={state?.message} success={state?.success} />

      <FormField
        label="Mot de passe actuel"
        name="currentPassword"
        type="password"
        autoComplete="current-password"
        errors={state?.fieldErrors?.currentPassword}
      />
      <FormField
        label="Nouveau mot de passe"
        name="newPassword"
        type="password"
        autoComplete="new-password"
        hint="8 caractères minimum, avec majuscule, minuscule, chiffre et caractère spécial"
        errors={state?.fieldErrors?.newPassword}
      />
      <FormField
        label="Confirmer le nouveau mot de passe"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        errors={state?.fieldErrors?.confirmPassword}
      />

      <Button type="submit" disabled={isPending} className="self-start">
        {isPending ? "Enregistrement…" : "Changer le mot de passe"}
      </Button>
    </form>
  );
}
