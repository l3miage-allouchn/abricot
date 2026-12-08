import clsx from "clsx";
import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "outline";

/**
 * Classes du bouton de la maquette (variantes : plein noir, contour orange).
 * Exportées séparément pour styler aussi un lien <Link> comme un bouton.
 */
export function buttonStyles(variant: ButtonVariant = "primary", className?: string) {
  return clsx(
    "inline-flex h-[50px] items-center justify-center gap-2 rounded-[10px] px-6 text-base transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark",
    "disabled:cursor-not-allowed disabled:border-transparent disabled:bg-grey-200 disabled:text-grey-600",
    variant === "primary" && "bg-grey-800 text-white hover:bg-grey-950",
    variant === "outline" &&
      "border border-brand-dark bg-white text-brand-text hover:bg-brand-light",
    className,
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export default function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return <button type={type} className={buttonStyles(variant, className)} {...props} />;
}
