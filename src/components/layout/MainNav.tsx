"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const NAV_ITEMS = [
  {
    href: "/dashboard",
    label: "Tableau de bord",
    icon: "/images/icons/dashboard",
    iconWidth: 24,
    iconHeight: 24,
  },
  {
    href: "/projects",
    label: "Projets",
    icon: "/images/icons/projects",
    iconWidth: 29,
    iconHeight: 22,
  },
] as const;

// Menu principal. Composant client car il lit l'URL courante pour marquer la page active.
export default function MainNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Menu principal">
      <ul className="grid grid-cols-2 gap-2 md:flex md:gap-4">
        {NAV_ITEMS.map((item) => {
          // "/projects/123" doit aussi activer l'entrée "Projets"
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={clsx(
                  // Mobile : boutons compacts sur toute la largeur ; desktop : dimensions de la maquette
                  "group flex w-full items-center justify-center gap-3 rounded-[10px] py-3 text-sm transition-colors",
                  "md:w-auto md:gap-4 md:px-8 md:py-[27px] md:text-base lg:w-62",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark",
                  isActive
                    ? "bg-grey-950 text-white"
                    : "bg-white text-brand-text hover:bg-grey-950 hover:text-white",
                )}
              >
                {/* Icônes décoratives (alt vide) : le texte du lien suffit */}
                <Image
                  src={`${item.icon}-orange.svg`}
                  alt=""
                  width={item.iconWidth}
                  height={item.iconHeight}
                  className={clsx(isActive ? "hidden" : "group-hover:hidden")}
                />
                <Image
                  src={`${item.icon}-white.svg`}
                  alt=""
                  width={item.iconWidth}
                  height={item.iconHeight}
                  className={clsx(isActive ? "block" : "hidden group-hover:block")}
                />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
