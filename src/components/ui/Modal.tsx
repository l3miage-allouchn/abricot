"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import Icon from "./Icon";

type ModalProps = {
  triggerLabel: ReactNode;
  triggerAriaLabel?: string; // libellé précis quand plusieurs boutons identiques existent sur la page
  triggerClassName?: string; // apparence du bouton d'ouverture (bouton plein, lien…)
  title: ReactNode;
  // Le contenu reçoit une fonction pour fermer la modale (ex. après un enregistrement réussi)
  children: (close: () => void) => ReactNode;
};

/**
 * Modale basée sur l'élément HTML natif <dialog>.
 * showModal() gère nativement l'accessibilité : focus piégé dans la modale,
 * fermeture avec Échap, reste de la page inactif.
 */
export default function Modal({
  triggerLabel,
  triggerAriaLabel,
  triggerClassName,
  title,
  children,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const titleId = useId();

  const close = useCallback(() => setIsOpen(false), []);

  // Synchronise l'état React avec l'élément <dialog>
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={triggerAriaLabel}
        className={triggerClassName}
      >
        {triggerLabel}
      </button>

      {/* onClose : la touche Échap ferme le <dialog> nativement, on met l'état à jour */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={close}
        className="m-auto w-[calc(100%-2rem)] max-w-[598px] rounded-[10px] bg-white p-8 text-grey-950 shadow-xl md:px-[73px] md:py-[60px]"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Fermer"
          className="absolute top-6 right-6 rounded p-1 text-grey-600 hover:text-grey-950 focus-visible:outline-2 focus-visible:outline-brand-dark"
        >
          <Icon name="close" size={20} />
        </button>
        <h2 id={titleId} className="mb-8 font-heading text-2xl font-semibold text-grey-800">
          {title}
        </h2>
        {/* Contenu monté seulement à l'ouverture : le formulaire repart vide à chaque fois */}
        {isOpen && children(close)}
      </dialog>
    </>
  );
}
