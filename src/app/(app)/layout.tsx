import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

// Layout commun à toutes les pages accessibles une fois connecté
export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {/* Temporaire : les initiales viendront de l'utilisateur connecté (étape 6) */}
      <Header userInitials="AD" />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
