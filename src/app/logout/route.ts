import { redirect } from "next/navigation";
import { deleteSession } from "@/lib/session";

// Appelée quand le token est expiré ou invalide : on supprime le cookie puis on renvoie
// vers la connexion. (Un Server Component ne peut pas modifier les cookies lui-même.)
export async function GET() {
  await deleteSession();
  redirect("/login");
}
