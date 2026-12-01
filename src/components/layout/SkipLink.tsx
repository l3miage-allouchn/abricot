// Lien d'évitement : premier élément focusable de la page, visible uniquement au clavier.
// Il permet d'aller directement au contenu sans parcourir le menu (WCAG 2.4.1).
export default function SkipLink() {
  return (
    <a
      href="#contenu"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[10px] focus:bg-grey-950 focus:px-4 focus:py-3 focus:text-white focus:outline-2 focus:outline-offset-2 focus:outline-brand-dark"
    >
      Aller au contenu
    </a>
  );
}
