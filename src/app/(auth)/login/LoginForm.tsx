"use client";

import { useActionState } from "react";
import { login } from "@/actions/auth";
import Button from "@/components/ui/Button";
import FormField, { FormMessage } from "@/components/ui/FormField";

export default function LoginForm() {
  // state : erreurs renvoyées par l'action · isPending : vrai pendant l'envoi
  const [state, formAction, isPending] = useActionState(login, undefined);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6">
      <FormMessage message={state?.message} />

      <FormField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state?.values?.email}
        errors={state?.fieldErrors?.email}
      />
      <FormField
        label="Mot de passe"
        name="password"
        type="password"
        autoComplete="current-password"
        errors={state?.fieldErrors?.password}
      />

      <Button type="submit" disabled={isPending} className="mx-auto mt-2 w-[248px] max-w-full">
        {isPending ? "Connexion…" : "Se connecter"}
      </Button>
    </form>
  );
}
