import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Page introuvable" };

// Page 404 (absente du Figma) : reprend le logo, les couleurs et la typographie de l'application
export default function NotFound() {
  return (
    <main
      id="contenu"
      className="flex flex-1 flex-col items-center justify-center gap-8 px-6 py-16 text-center"
    >
      <Image src="/images/logo-orange.svg" alt="Abricot" width={147} height={19} />

      <div className="flex flex-col gap-3">
        <p className="font-heading text-8xl font-semibold text-brand-dark">404</p>
        <h1 className="font-heading text-2xl font-semibold text-grey-800">Page introuvable</h1>
        <p className="text-grey-600">
          La page que vous cherchez n&apos;existe pas ou a été déplacée.
        </p>
      </div>

      <Link
        href="/dashboard"
        className="rounded-[10px] bg-grey-950 px-6 py-4 text-white transition-colors hover:bg-grey-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
      >
        Retour au tableau de bord
      </Link>
    </main>
  );
}
