import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ApiError, apiRequest } from "@/lib/api";
import { AUTH_COOKIE } from "@/lib/constants";
import type { User } from "@/types/api";

// Même durée de vie que le token JWT émis par l'API (7 jours)
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

// Range le token dans un cookie inaccessible au JavaScript du navigateur
export async function createSession(token: string) {
  (await cookies()).set(AUTH_COOKIE, token, {
    httpOnly: true, // illisible par document.cookie : protège contre le vol par XSS
    secure: process.env.NODE_ENV === "production", // HTTPS uniquement en production
    sameSite: "lax", // non envoyé par les formulaires d'autres sites (CSRF)
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function deleteSession() {
  (await cookies()).delete(AUTH_COOKIE);
}

/**
 * Renvoie l'utilisateur connecté.
 * cache() évite d'appeler l'API plusieurs fois pendant le rendu d'une même page.
 * Si le token est expiré ou invalide, on nettoie la session via /logout.
 */
export const getCurrentUser = cache(async (): Promise<User> => {
  try {
    const { user } = await apiRequest<{ user: User }>("/auth/profile");
    return user;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect("/logout");
    }
    throw error;
  }
});
