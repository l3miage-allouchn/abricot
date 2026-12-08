import Link from "next/link";

type AuthLinkProps = {
  question: string;
  href: string;
  label: string;
};

// Lien de bas de page : "Pas encore de compte ? Créer un compte"
export default function AuthLink({ question, href, label }: AuthLinkProps) {
  return (
    <p className="mt-auto pt-12 text-sm text-grey-950">
      {question}{" "}
      <Link
        href={href}
        className="ml-1 text-brand-text underline underline-offset-2 hover:text-grey-950 focus-visible:outline-2 focus-visible:outline-brand-dark"
      >
        {label}
      </Link>
    </p>
  );
}
