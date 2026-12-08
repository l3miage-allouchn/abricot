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
      <ul className="flex gap-4">
        {NAV_ITEMS.map((item) => {
          // "/projects/123" doit aussi activer l'entrée "Projets"
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={clsx(
                  "group flex w-62 items-center justify-center gap-4 rounded-[10px] py-[27px] transition-colors",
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
