import clsx from "clsx";
import PasswordInput from "@/components/ui/PasswordInput";

type FormFieldProps = {
  id?: string; // à préciser si le même champ apparaît plusieurs fois sur la page
  label: string;
  name: string;
  type?: "text" | "email" | "password" | "date";
  autoComplete?: string;
  defaultValue?: string;
  errors?: string[];
  required?: boolean;
  multiline?: boolean; // zone de texte sur plusieurs lignes (description)
  hint?: string; // aide affichée sous le libellé
  placeholder?: string;
  hideLabel?: boolean; // libellé masqué visuellement mais toujours lu par les lecteurs d'écran
  min?: string; // date minimale proposée par le calendrier (champ date)
};

// Classes communes aux champs de saisie (réutilisées par les <select> et <textarea>)
export const inputStyles = clsx(
  "w-full rounded-[4px] border border-grey-200 bg-white px-4 text-sm text-grey-950",
  "focus:border-brand-dark focus:outline-2 focus:outline-offset-0 focus:outline-brand-light",
  "aria-invalid:border-error-text",
);

// Champ de formulaire accessible : libellé relié au champ, erreur annoncée par les lecteurs d'écran
export default function FormField({
  id,
  label,
  name,
  type = "text",
  autoComplete,
  defaultValue,
  errors,
  required = true,
  multiline = false,
  hint,
  placeholder,
  hideLabel = false,
  min,
}: FormFieldProps) {
  const inputId = id ?? `field-${name}`;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  const hasError = Boolean(errors?.length);

  // aria-describedby relie l'aide et l'erreur au champ : elles sont lues avec lui
  const describedBy = [hint && hintId, hasError && errorId].filter(Boolean).join(" ") || undefined;

  const commonProps = {
    id: inputId,
    name,
    defaultValue,
    required,
    placeholder,
    "aria-invalid": hasError,
    "aria-describedby": describedBy,
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className={clsx("text-sm text-grey-950", hideLabel && "sr-only")}>
        {label}
      </label>
      {hint && (
        <p id={hintId} className="text-xs text-grey-600">
          {hint}
        </p>
      )}
      {multiline ? (
        <textarea {...commonProps} rows={4} className={clsx(inputStyles, "resize-y py-3")} />
      ) : type === "password" ? (
        <PasswordInput
          {...commonProps}
          autoComplete={autoComplete}
          className={clsx(inputStyles, "h-[53px]")}
        />
      ) : (
        <input
          {...commonProps}
          type={type}
          min={min}
          autoComplete={autoComplete}
          className={clsx(inputStyles, "h-[53px]")}
        />
      )}
      {hasError && (
        <p id={errorId} className="text-sm text-error-text">
          {errors?.[0]}
        </p>
      )}
    </div>
  );
}

// Message général d'un formulaire (erreur ou succès), annoncé aux lecteurs d'écran
export function FormMessage({ message, success }: { message?: string; success?: boolean }) {
  if (!message) return null;
  return (
    <p
      role={success ? "status" : "alert"}
      className={clsx(
        "rounded-[4px] px-4 py-3 text-sm",
        success ? "bg-success-light text-[#1B7A43]" : "bg-error-light text-error-text",
      )}
    >
      {message}
    </p>
  );
}
