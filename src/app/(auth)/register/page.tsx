import type { Metadata } from "next";
import AuthLink from "../AuthLink";
import RegisterForm from "./RegisterForm";

export const metadata: Metadata = { title: "Inscription" };

export default function RegisterPage() {
  return (
    <>
      <div className="my-auto pt-16">
        <h1 className="mb-10 text-center font-heading text-[2.5rem] font-semibold text-brand-dark">
          Inscription
        </h1>
        <RegisterForm />
      </div>
      <AuthLink question="Déjà inscrit ?" href="/login" label="Se connecter" />
    </>
  );
}
