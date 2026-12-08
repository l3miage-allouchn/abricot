import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  subtitle?: ReactNode;
  actions?: ReactNode; // boutons affichés à droite (ex. "Créer un projet")
};

// En-tête commun aux pages connectées : titre, sous-titre et actions
export default function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-col gap-3">
        <h1 className="font-heading text-2xl font-semibold text-grey-800">{title}</h1>
        {subtitle && <p className="text-lg text-grey-800">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  );
}

// Conteneur de largeur maximale centré, utilisé par toutes les pages connectées
export function PageContainer({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10 px-6 py-12 lg:py-20">
      {children}
    </div>
  );
}
