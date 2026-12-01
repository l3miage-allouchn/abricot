import Image from "next/image";
import Link from "next/link";
import MainNav from "./MainNav";

type HeaderProps = {
  userInitials: string;
};

// En-tête de l'application connectée : logo, menu principal et accès au compte
export default function Header({ userInitials }: HeaderProps) {
  return (
    <header className="flex items-center justify-between bg-white px-[100px] py-2 shadow-[0_4px_12px_1px_rgba(0,0,0,0.02)]">
      <Link
        href="/dashboard"
        className="rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark"
      >
        <Image
          src="/images/logo-orange.svg"
          alt="Abricot, retour au tableau de bord"
          width={147}
          height={19}
          priority
        />
      </Link>

      <MainNav />

      <Link
        href="/profile"
        aria-label="Mon compte"
        className="flex size-[65px] items-center justify-center rounded-full bg-brand-light text-sm tracking-[0.28px] text-grey-950 uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
      >
        {userInitials}
      </Link>
    </header>
  );
}
