"use client";

import { useActionState } from "react";
import { updateProfile } from "@/actions/profile";
import Button from "@/components/ui/Button";
import FormField, { FormMessage } from "@/components/ui/FormField";
import type { User } from "@/types/api";

type ProfileFormProps = {
  user: User;
};

export default function ProfileForm({ user }: ProfileFormProps) {
  const [state, formAction, isPending] = useActionState(updateProfile, undefined);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6">
      <FormMessage message={state?.message} success={state?.success} />

      <FormField
        label="Nom"
        name="name"
        autoComplete="name"
        defaultValue={state?.values?.name ?? user.name ?? ""}
        errors={state?.fieldErrors?.name}
      />
      <FormField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state?.values?.email ?? user.email}
        errors={state?.fieldErrors?.email}
      />

      <Button type="submit" disabled={isPending} className="self-start">
        {isPending ? "Enregistrement…" : "Modifier les informations"}
      </Button>
    </form>
  );
}
