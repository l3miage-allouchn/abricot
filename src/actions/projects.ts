"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { ApiError, apiRequest } from "@/lib/api";
import { apiErrorToFormState, getFormValues, type FormState } from "@/lib/form";
import { getCurrentUser } from "@/lib/session";
import { emailSchema } from "@/lib/validation";
import type { Project, User } from "@/types/api";

const projectSchema = z.object({
  name: z.string().trim().min(2, "Le nom doit contenir au moins 2 caractères").max(100),
  description: z.string().trim().max(500, "500 caractères maximum"),
});

// "a@b.com, c@d.com" → ["a@b.com", "c@d.com"]
function parseEmailList(value: string): string[] {
  return value
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

// L'API ignore les e-mails inconnus sans prévenir : on vérifie donc qu'ils existent
async function findUnknownEmails(emails: string[]): Promise<string[]> {
  const unknown: string[] = [];
  for (const email of emails) {
    const { users } = await apiRequest<{ users: User[] }>(
      `/users/search?query=${encodeURIComponent(email)}`,
    );
    if (!users.some((user) => user.email === email)) unknown.push(email);
  }
  return unknown;
}

export async function createProject(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = getFormValues(formData);
  const parsed = projectSchema.safeParse(values);
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  const contributors = parseEmailList(values.contributors ?? "");
  const invalidEmail = contributors.find((email) => !emailSchema.safeParse(email).success);
  if (invalidEmail) {
    return { fieldErrors: { contributors: [`Adresse e-mail invalide : ${invalidEmail}`] }, values };
  }

  // Le créateur est déjà propriétaire : l'ajouter aussi comme contributeur créerait un doublon
  const currentUser = await getCurrentUser();
  if (contributors.includes(currentUser.email.toLowerCase())) {
    return {
      fieldErrors: {
        contributors: ["Vous êtes déjà propriétaire du projet : inutile d'ajouter votre e-mail"],
      },
      values,
    };
  }

  let projectId: string;
  try {
    const unknownEmails = await findUnknownEmails(contributors);
    if (unknownEmails.length > 0) {
      return {
        fieldErrors: { contributors: [`Aucun compte trouvé pour : ${unknownEmails.join(", ")}`] },
        values,
      };
    }

    // Le créateur devient automatiquement propriétaire et administrateur du projet
    const { project } = await apiRequest<{ project: Project }>("/projects", {
      method: "POST",
      body: { ...parsed.data, contributors },
    });
    projectId = project.id;
  } catch (error) {
    if (error instanceof ApiError) return apiErrorToFormState(error, values);
    throw error;
  }

  redirect(`/projects/${projectId}`);
}

// projectId est fixé à l'avance avec .bind() dans la page
export async function updateProject(
  projectId: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = getFormValues(formData);
  const parsed = projectSchema.safeParse(values);
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  try {
    await apiRequest(`/projects/${projectId}`, { method: "PUT", body: parsed.data });
  } catch (error) {
    if (error instanceof ApiError) return apiErrorToFormState(error, values);
    throw error;
  }

  revalidatePath(`/projects/${projectId}`);
  return { success: true, message: "Le projet a été mis à jour.", values };
}

export async function deleteProject(projectId: string) {
  await apiRequest(`/projects/${projectId}`, { method: "DELETE" });
  revalidatePath("/projects");
  redirect("/projects");
}

export async function addContributor(
  projectId: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = getFormValues(formData);
  const parsed = z.object({ email: emailSchema }).safeParse(values);
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  const email = parsed.data.email.toLowerCase();
  try {
    // L'API ne refuse pas le propriétaire ni un membre existant : on le vérifie avant l'ajout
    const { project } = await apiRequest<{ project: Project }>(`/projects/${projectId}`);
    const memberEmails = [project.owner, ...project.members.map((member) => member.user)].map(
      (user) => user.email.toLowerCase(),
    );
    if (memberEmails.includes(email)) {
      return { fieldErrors: { email: ["Cette personne fait déjà partie du projet"] }, values };
    }

    await apiRequest(`/projects/${projectId}/contributors`, {
      method: "POST",
      body: { email, role: "CONTRIBUTOR" },
    });
  } catch (error) {
    if (error instanceof ApiError) return apiErrorToFormState(error, values);
    throw error;
  }

  revalidatePath(`/projects/${projectId}`);
  return { success: true, message: "Contributeur ajouté." };
}

export async function removeContributor(projectId: string, userId: string) {
  await apiRequest(`/projects/${projectId}/contributors/${userId}`, { method: "DELETE" });
  revalidatePath(`/projects/${projectId}`);
}
