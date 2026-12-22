"use client";

import { useState, type ComponentProps } from "react";
import clsx from "clsx";
import Icon from "@/components/ui/Icon";

// Champ mot de passe avec un bouton pour afficher ou masquer la saisie
export default function PasswordInput({ className, ...props }: ComponentProps<"input">) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative">
      <input
        {...props}
        type={isVisible ? "text" : "password"}
        className={clsx(className, "pr-12")}
      />
      <button
        type="button"
        onClick={() => setIsVisible((visible) => !visible)}
        aria-label={isVisible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
        aria-pressed={isVisible}
        className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-[4px] text-grey-600 hover:text-grey-950 focus-visible:outline-2 focus-visible:outline-brand-dark"
      >
        <Icon name={isVisible ? "eyeOff" : "eye"} size={20} />
      </button>
    </div>
  );
}
