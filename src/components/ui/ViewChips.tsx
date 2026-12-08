import clsx from "clsx";
import Link, { type LinkProps } from "next/link";
import Icon, { type IconName } from "./Icon";

type Chip = {
  id: string;
  label: string;
  icon: IconName;
  href: LinkProps["href"];
};

type ViewChipsProps = {
  label: string; // nom de la navigation pour les lecteurs d'écran
  chips: Chip[];
  activeId: string;
};

// Boutons de bascule entre vues ("Chips" de la maquette), sous forme de liens
export default function ViewChips({ label, chips, activeId }: ViewChipsProps) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-2.5">
        {chips.map((chip) => {
          const isActive = chip.id === activeId;
          return (
            <li key={chip.id}>
              <Link
                href={chip.href}
                aria-current={isActive ? "true" : undefined}
                className={clsx(
                  "flex h-[45px] items-center gap-2.5 rounded-[4px] px-4 text-sm text-brand-text transition-colors",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark",
                  isActive ? "bg-brand-light" : "bg-white hover:bg-brand-light",
                )}
              >
                <Icon name={chip.icon} size={16} />
                {chip.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
