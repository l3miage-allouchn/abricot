"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { ApiError, apiRequest } from "@/lib/api";
import { apiErrorToFormState, getFormValues, type FormState } from "@/lib/form";
import { createSession, deleteSession } from "@/lib/session";
import { emailSchema, nameSchema, passwordSchema } from "@/lib/validation";
import type { User } from "@/types/api";

const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Le mot de passe est requis"),
});

const registerSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
});

type AuthResponse = { user: User; token: string };

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = getFormValues(formData);
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  try {
    const { token } = await apiRequest<AuthResponse>("/auth/login", {
      method: "POST",
      body: parsed.data,
    });
    await createSession(token);
  } catch (error) {
    if (error instanceof ApiError) return apiErrorToFormState(error, values);
    throw error;
  }

  // redirect() doit être appelé hors du try/catch (il fonctionne en levant une exception)
  redirect("/dashboard");
}

export async function register(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = getFormValues(formData);
  const parsed = registerSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  try {
    const { token } = await apiRequest<AuthResponse>("/auth/register", {
      method: "POST",
      body: parsed.data,
    });
    // Le compte est créé : l'utilisateur est directement connecté
    await createSession(token);
  } catch (error) {
    if (error instanceof ApiError) return apiErrorToFormState(error, values);
    throw error;
  }

  redirect("/dashboard");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
