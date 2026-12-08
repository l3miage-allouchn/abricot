import type { Metadata } from "next";
import AuthLink from "../AuthLink";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Connexion" };

export default function LoginPage() {
  return (
    <>
      <div className="my-auto pt-16">
        <h1 className="mb-10 text-center font-heading text-[2.5rem] font-semibold text-brand-dark">
          Connexion
        </h1>
        <LoginForm />
      </div>
      <AuthLink question="Pas encore de compte ?" href="/register" label="Créer un compte" />
    </>
  );
}
