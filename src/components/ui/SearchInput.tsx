import clsx from "clsx";
import { inputStyles } from "./FormField";
import Icon from "./Icon";

type SearchInputProps = {
  id: string;
  label: string;
  defaultValue?: string;
  className?: string;
};

// Champ de recherche de la maquette : la loupe est le bouton qui envoie le formulaire parent
export default function SearchInput({ id, label, defaultValue, className }: SearchInputProps) {
  return (
    <div className={clsx("relative", className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        type="search"
        name="q"
        placeholder={label}
        defaultValue={defaultValue}
        className={clsx(
          inputStyles,
          "h-[63px] rounded-[10px] pr-14 pl-8 placeholder:text-grey-600",
        )}
      />
      <button
        type="submit"
        aria-label="Lancer la recherche"
        className="absolute top-1/2 right-4 -translate-y-1/2 rounded p-2 text-grey-600 hover:text-grey-950 focus-visible:outline-2 focus-visible:outline-brand-dark"
      >
        <Icon name="search" size={16} />
      </button>
    </div>
  );
}
