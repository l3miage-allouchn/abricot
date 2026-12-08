import Image from "next/image";

// Layout des pages publiques (connexion, inscription) : formulaire à gauche, visuel à droite
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main id="contenu" className="flex min-h-screen flex-1">
      <div className="flex w-full flex-col items-center bg-grey-50 px-6 py-12 lg:w-[39%] lg:py-16">
        <Image src="/images/logo-orange.svg" alt="Abricot" width={252} height={32} priority />
        <div className="flex w-full max-w-[283px] flex-1 flex-col">{children}</div>
      </div>

      {/* Image décorative (alt vide), masquée sur les petits écrans */}
      <div className="relative hidden lg:block lg:flex-1">
        <Image
          src="/images/auth-visual.jpg"
          alt=""
          fill
          priority
          sizes="61vw"
          className="object-cover object-[70%_center]"
        />
      </div>
    </main>
  );
}
