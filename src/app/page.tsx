import { redirect } from "next/navigation";

// La racine n'a pas de contenu propre : on envoie vers le tableau de bord.
// Si l'utilisateur n'est pas connecté, la protection des routes le renverra vers /login.
export default function HomePage() {
  redirect("/dashboard");
}
