// Layout des pages publiques (connexion, inscription) : sans menu ni footer
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main id="contenu" className="flex flex-1">
      {children}
    </main>
  );
}
