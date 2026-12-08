import type { ApiError } from "@/lib/api";

// État renvoyé par une Server Action à son formulaire
export type FormState =
  | {
      success?: boolean;
      message?: string;
      fieldErrors?: Record<string, string[] | undefined>;
      values?: Record<string, string>; // valeurs saisies, pour ne pas vider le formulaire après une erreur
    }
  | undefined;

// Récupère les valeurs texte d'un formulaire (sans les mots de passe, jamais renvoyés au navigateur)
export function getFormValues(formData: FormData): Record<string, string> {
  const values: Record<string, string> = {};
  formData.forEach((value, key) => {
    if (typeof value === "string" && !key.toLowerCase().includes("password")) {
      values[key] = value;
    }
  });
  return values;
}

// Convertit les erreurs de validation de l'API en erreurs par champ
export function apiErrorToFormState(error: ApiError, values: Record<string, string>): FormState {
  const fieldErrors: Record<string, string[]> = {};
  for (const { field, message } of error.fieldErrors) {
    fieldErrors[field] = [...(fieldErrors[field] ?? []), message];
  }
  return { message: error.message, fieldErrors, values };
}
