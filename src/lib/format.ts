import type { User } from "@/types/api";

// Initiales affichées dans l'avatar : "Alice Martin" → "AM", sinon première lettre de l'e-mail
export function getInitials(user: User): string {
  if (user.name) {
    return user.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  }
  return user.email[0].toUpperCase();
}

// Nom affiché d'un utilisateur (le nom est facultatif dans la base)
export function getDisplayName(user: User): string {
  return user.name ?? user.email;
}

// "2026-03-09T00:00:00.000Z" → "9 mars" (format court des maquettes)
export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(isoDate));
}

// Date du jour au format des champs date ("2026-12-22"), à l'heure de Paris
// (même résultat sur le serveur et dans le navigateur)
export function getTodayDate(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date());
}
