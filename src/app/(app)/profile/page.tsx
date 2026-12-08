import type { Metadata } from "next";
import { logout } from "@/actions/auth";
import { PageContainer } from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import { getDisplayName } from "@/lib/format";
import { getCurrentUser } from "@/lib/session";
import PasswordForm from "./PasswordForm";
import ProfileForm from "./ProfileForm";

export const metadata: Metadata = { title: "Mon compte" };

const panelStyles =
  "flex flex-col gap-10 rounded-[10px] border border-grey-200 bg-white px-6 py-10 md:px-[59px]";

export default async function ProfilePage() {
  // Déjà chargé par le layout : cache() évite un second appel à l'API
  const user = await getCurrentUser();

  return (
    <PageContainer>
      <section aria-labelledby="profile-title" className={panelStyles}>
        <div className="flex flex-col gap-2">
          <h1 id="profile-title" className="text-lg font-semibold text-grey-950">
            Mon compte
          </h1>
          <p className="text-base text-grey-600">{getDisplayName(user)}</p>
        </div>
        <ProfileForm user={user} />
      </section>

      <section aria-labelledby="password-title" className={panelStyles}>
        <h2 id="password-title" className="text-lg font-semibold text-grey-950">
          Mot de passe
        </h2>
        <PasswordForm />
      </section>

      {/* Formulaire plutôt que lien : la déconnexion modifie l'état, elle passe donc par un POST */}
      <form action={logout}>
        <Button type="submit" variant="outline">
          Se déconnecter
        </Button>
      </form>
    </PageContainer>
  );
}
