"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { ApiError, apiRequest } from "@/lib/api";
import { apiErrorToFormState, getFormValues, type FormState } from "@/lib/form";
import { emailSchema, nameSchema, passwordSchema } from "@/lib/validation";

const profileSchema = z.object({
  name: nameSchema,
  email: emailSchema,
});

const passwordFormSchema = z
  .object({
    currentPassword: z.string().min(1, "Le mot de passe actuel est requis"),
    newPassword: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"],
  });

export async function updateProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = getFormValues(formData);
  const parsed = profileSchema.safeParse(values);
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  try {
    await apiRequest("/auth/profile", { method: "PUT", body: parsed.data });
  } catch (error) {
    if (error instanceof ApiError) return apiErrorToFormState(error, values);
    throw error;
  }

  // Recharge les données affichées (page et initiales de l'en-tête)
  revalidatePath("/", "layout");
  return { success: true, message: "Vos informations ont été mises à jour.", values };
}

export async function updatePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = passwordFormSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }

  const { currentPassword, newPassword } = parsed.data;
  try {
    await apiRequest("/auth/password", {
      method: "PUT",
      body: { currentPassword, newPassword },
    });
  } catch (error) {
    if (error instanceof ApiError) return apiErrorToFormState(error, {});
    throw error;
  }

  return { success: true, message: "Votre mot de passe a été modifié." };
}
