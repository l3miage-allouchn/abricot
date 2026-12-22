"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { ApiError, apiRequest } from "@/lib/api";
import { apiErrorToFormState, getFormValues, type FormState } from "@/lib/form";
import { getTodayDate } from "@/lib/format";
import type { Task } from "@/types/api";

const taskSchema = z.object({
  title: z.string().trim().min(2, "Le titre doit contenir au moins 2 caractères").max(200),
  description: z.string().trim().max(1000, "1000 caractères maximum"),
  dueDate: z.string().min(1, "L'échéance est requise"),
  status: z.enum(["TODO", "IN_PROGRESS", "DONE"], { error: "Choisissez un statut" }),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]),
  assigneeIds: z.array(z.string()),
});

// Lit et valide le formulaire de tâche (création et modification)
function parseTaskForm(formData: FormData) {
  const values = getFormValues(formData);
  const assigneeIds = formData.getAll("assigneeIds").map(String);
  // Les cases cochées sont gardées pour re-remplir le formulaire en cas d'erreur
  values.assigneeIds = assigneeIds.join(",");
  const parsed = taskSchema.safeParse({ ...values, assigneeIds });
  return { values, parsed };
}

const PAST_DATE_ERROR = "L'échéance ne peut pas être antérieure à aujourd'hui";

// Les dates "AAAA-MM-JJ" se comparent directement comme du texte
function isPastDate(date: string): boolean {
  return date < getTodayDate();
}

export async function createTask(
  projectId: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const { values, parsed } = parseTaskForm(formData);
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }
  // L'API accepte une échéance passée : on la refuse ici
  if (isPastDate(parsed.data.dueDate)) {
    return { fieldErrors: { dueDate: [PAST_DATE_ERROR] }, values };
  }
  const { status, ...taskData } = parsed.data;

  try {
    const { task } = await apiRequest<{ task: Task }>(`/projects/${projectId}/tasks`, {
      method: "POST",
      body: taskData,
    });
    // L'API crée toujours la tâche "À faire" : on applique ensuite le statut choisi
    if (status !== "TODO") {
      await apiRequest(`/projects/${projectId}/tasks/${task.id}`, {
        method: "PUT",
        body: { status },
      });
    }
  } catch (error) {
    if (error instanceof ApiError) return apiErrorToFormState(error, values);
    throw error;
  }

  revalidatePath(`/projects/${projectId}`);
  return { success: true, message: "La tâche a été créée." };
}

export async function updateTask(
  projectId: string,
  taskId: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const { values, parsed } = parseTaskForm(formData);
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }
  // Une date passée n'est acceptée que si elle n'a pas été changée (tâche déjà en retard)
  const { dueDate } = parsed.data;
  if (isPastDate(dueDate) && dueDate !== formData.get("previousDueDate")) {
    return { fieldErrors: { dueDate: [PAST_DATE_ERROR] }, values };
  }

  try {
    await apiRequest(`/projects/${projectId}/tasks/${taskId}`, {
      method: "PUT",
      body: parsed.data,
    });
  } catch (error) {
    if (error instanceof ApiError) return apiErrorToFormState(error, values);
    throw error;
  }

  revalidatePath(`/projects/${projectId}`);
  return { success: true, message: "La tâche a été modifiée." };
}

export async function deleteTask(projectId: string, taskId: string) {
  await apiRequest(`/projects/${projectId}/tasks/${taskId}`, { method: "DELETE" });
  revalidatePath(`/projects/${projectId}`);
}

export async function addComment(
  projectId: string,
  taskId: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = getFormValues(formData);
  const parsed = z
    .object({ content: z.string().trim().min(1, "Le commentaire est vide").max(2000) })
    .safeParse(values);
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  try {
    await apiRequest(`/projects/${projectId}/tasks/${taskId}/comments`, {
      method: "POST",
      body: parsed.data,
    });
  } catch (error) {
    if (error instanceof ApiError) return apiErrorToFormState(error, values);
    throw error;
  }

  revalidatePath(`/projects/${projectId}`);
  return { success: true };
}
