import clsx from "clsx";
import { getDisplayName, getInitials } from "@/lib/format";
import type { User } from "@/types/api";

type UserIconProps = {
  user: User;
  highlighted?: boolean; // fond orange clair (propriétaire, utilisateur connecté)
  labelled?: boolean; // vrai si le nom n'est pas écrit à côté : il est alors annoncé aux lecteurs d'écran
};

// Pastille avec les initiales de l'utilisateur
export default function UserIcon({ user, highlighted = false, labelled = false }: UserIconProps) {
  const name = getDisplayName(user);

  return (
    <span
      {...(labelled ? { role: "img", "aria-label": name } : { "aria-hidden": true })}
      title={name}
      className={clsx(
        "inline-flex size-[27px] shrink-0 items-center justify-center rounded-full text-[10px] text-grey-950 uppercase",
        highlighted ? "bg-brand-light" : "bg-grey-200",
      )}
    >
      {getInitials(user)}
    </span>
  );
}
