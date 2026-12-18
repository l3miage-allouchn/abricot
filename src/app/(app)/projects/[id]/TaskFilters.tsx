"use client";

import clsx from "clsx";
import { inputStyles } from "@/components/ui/FormField";
import Icon from "@/components/ui/Icon";
import SearchInput from "@/components/ui/SearchInput";
import { STATUS_LABELS, VISIBLE_STATUSES } from "@/lib/tasks";

type TaskFiltersProps = {
  status?: string;
  query?: string;
  view?: string; // vue affichée (liste ou calendrier), conservée lors du filtrage
};

/**
 * Filtre et recherche via un formulaire GET : les critères sont placés dans l'URL
 * (?status=TODO&q=api). Le choix d'un statut envoie le formulaire automatiquement ;
 * sans JavaScript, la loupe permet toujours de l'envoyer.
 */
export default function TaskFilters({ status, query, view }: TaskFiltersProps) {
  return (
    <form
      method="get"
      role="search"
      aria-label="Filtrer les tâches"
      className="flex flex-col gap-4 sm:flex-row"
    >
      {view && <input type="hidden" name="view" value={view} />}
      <div className="relative sm:w-[152px]">
        <label htmlFor="filter-status" className="sr-only">
          Statut
        </label>
        <select
          id="filter-status"
          name="status"
          defaultValue={status ?? ""}
          onChange={(event) => event.currentTarget.form?.requestSubmit()}
          className={clsx(inputStyles, "h-[63px] appearance-none rounded-[10px] pr-10 pl-8")}
        >
          <option value="">Statut</option>
          {VISIBLE_STATUSES.map((value) => (
            <option key={value} value={value}>
              {STATUS_LABELS[value]}
            </option>
          ))}
        </select>
        <Icon
          name="chevronDown"
          size={16}
          className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-grey-600"
        />
      </div>
      <SearchInput
        id="filter-query"
        label="Rechercher une tâche"
        defaultValue={query}
        className="sm:w-[283px]"
      />
    </form>
  );
}
