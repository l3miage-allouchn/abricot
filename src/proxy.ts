import { NextResponse, type NextRequest } from "next/server";
import { AUTH_COOKIE } from "@/lib/constants";

// Pages accessibles sans être connecté
const PUBLIC_PATHS = ["/login", "/register"];

// Exécuté avant chaque page : redirige selon la présence du cookie de session
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoggedIn = request.cookies.has(AUTH_COOKIE);
  const isPublicPath = PUBLIC_PATHS.includes(pathname);

  // Non connecté sur une page privée : direction la connexion
  if (!isLoggedIn && !isPublicPath) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Déjà connecté sur connexion / inscription : direction le tableau de bord
  if (isLoggedIn && isPublicPath) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Exclut les fichiers techniques et les images, ainsi que /logout (toujours accessible)
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/|logout).*)"],
};
