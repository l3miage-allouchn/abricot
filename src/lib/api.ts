import { cookies } from "next/headers";
import type { ApiResponse, FieldError } from "@/types/api";

// Nom du cookie httpOnly qui contient le token JWT
export const AUTH_COOKIE = "abricot_token";

// Erreur renvoyée par l'API, avec le code HTTP et le détail par champ si disponible
export class ApiError extends Error {
  status: number;
  code?: string;
  fieldErrors: FieldError[];

  constructor(message: string, status: number, code?: string, fieldErrors: FieldError[] = []) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
};

/**
 * Appelle l'API back-end depuis le serveur Next.
 * Le token est lu dans le cookie et ajouté à l'en-tête Authorization :
 * il n'est donc jamais exposé au navigateur.
 * Renvoie directement `data` en cas de succès, lève une ApiError sinon.
 */
export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body } = options;
  const token = (await cookies()).get(AUTH_COOKIE)?.value;

  let response: Response;
  try {
    response = await fetch(`${process.env.API_URL}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    // Le back-end est éteint ou injoignable
    throw new ApiError("Le serveur est injoignable. Réessayez plus tard.", 503);
  }

  const json = (await response.json()) as ApiResponse<T>;

  if (!response.ok || !json.success) {
    const fieldErrors = (json.data as { errors?: FieldError[] } | undefined)?.errors ?? [];
    throw new ApiError(json.message, response.status, json.error, fieldErrors);
  }

  return json.data as T;
}
