"use client";

import { useActionState } from "react";
import { register } from "@/actions/auth";
import Button from "@/components/ui/Button";
import FormField, { FormMessage } from "@/components/ui/FormField";

export default function RegisterForm() {
  const [state, formAction, isPending] = useActionState(register, undefined);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6">
      <FormMessage message={state?.message} />

      <FormField
        label="Nom"
        name="name"
        autoComplete="name"
        defaultValue={state?.values?.name}
        errors={state?.fieldErrors?.name}
      />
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
        autoComplete="new-password"
        hint="8 caractères minimum, avec majuscule, minuscule, chiffre et caractère spécial"
        errors={state?.fieldErrors?.password}
      />

      <Button type="submit" disabled={isPending} className="mx-auto mt-2 w-[248px] max-w-full">
        {isPending ? "Inscription…" : "S'inscrire"}
      </Button>
    </form>
  );
}
