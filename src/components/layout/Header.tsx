import Image from "next/image";
import Link from "next/link";
import MainNav from "./MainNav";

type HeaderProps = {
  userInitials: string;
};

// En-tête de l'application connectée : logo, menu principal et accès au compte.
// Mobile : logo et avatar sur la 1re ligne, menu en pleine largeur dessous (propriété order).
export default function Header({ userInitials }: HeaderProps) {
  return (
    <header className="flex flex-wrap items-center gap-y-3 bg-white px-4 py-3 shadow-[0_4px_12px_1px_rgba(0,0,0,0.02)] md:flex-nowrap md:justify-between md:px-10 md:py-2 lg:px-[100px]">
      <Link
        href="/dashboard"
        className="order-1 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark"
      >
        <Image
          src="/images/logo-orange.svg"
          alt="Abricot, retour au tableau de bord"
          width={147}
          height={19}
          priority
        />
      </Link>

      <div className="order-3 w-full md:order-2 md:w-auto">
        <MainNav />
      </div>

      <Link
        href="/profile"
        // Le nom accessible contient le texte visible (initiales) : critère WCAG 2.5.3
        aria-label={`${userInitials}, mon compte`}
        className="order-2 ml-auto flex size-12 items-center justify-center rounded-full bg-brand-light text-sm tracking-[0.28px] text-grey-950 uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark md:order-3 md:ml-0 md:size-[65px]"
      >
        {userInitials}
      </Link>
    </header>
  );
}
