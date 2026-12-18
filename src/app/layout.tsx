import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import SkipLink from "@/components/layout/SkipLink";
import "./globals.css";

// Polices de la maquette, hébergées par Next.js (aucun appel à Google côté navigateur)
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["600"],
});

export const metadata: Metadata = {
  title: {
    default: "Abricot",
    template: "%s | Abricot",
  },
  description: "Gestion de projet collaborative pour freelances",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning : certaines extensions de navigateur ajoutent des attributs à <html>
    // avant le chargement de React. Ne s'applique qu'aux attributs de cette balise, pas aux enfants.
    <html
      lang="fr"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
