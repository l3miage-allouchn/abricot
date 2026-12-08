import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { getInitials } from "@/lib/format";
import { getCurrentUser } from "@/lib/session";

// Layout commun à toutes les pages accessibles une fois connecté
export default async function AppLayout({ children }: LayoutProps<"/">) {
  const user = await getCurrentUser();

  return (
    <>
      <Header userInitials={getInitials(user)} />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
