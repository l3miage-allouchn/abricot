"use client";

import clsx from "clsx";
import { useActionState, useEffect } from "react";
import Button from "@/components/ui/Button";
import FormField, { FormMessage, inputStyles } from "@/components/ui/FormField";
import Icon from "@/components/ui/Icon";
import type { FormState } from "@/lib/form";
import { getDisplayName, getTodayDate } from "@/lib/format";
import { PRIORITY_LABELS, STATUS_LABELS, VISIBLE_STATUSES } from "@/lib/tasks";
import type { Task, TaskPriority, User } from "@/types/api";

type TaskFormProps = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  members: User[]; // personnes à qui la tâche peut être assignée
  task?: Task; // absent en création
  submitLabel: string;
  onSuccess: () => void;
};

// Couleurs des statuts quand ils sont sélectionnés (mêmes teintes que les tags)
const STATUS_CHECKED: Record<string, string> = {
  TODO: "has-checked:bg-error-light has-checked:text-[#C42B2B] has-checked:border-[#C42B2B]",
  IN_PROGRESS:
    "has-checked:bg-warning-light has-checked:text-[#9A5B00] has-checked:border-[#9A5B00]",
  DONE: "has-checked:bg-success-light has-checked:text-[#1B7A43] has-checked:border-[#1B7A43]",
};

// Pastille cliquable (case à cocher ou bouton radio masqué visuellement mais accessible)
const choiceStyles = clsx(
  "flex cursor-pointer items-center gap-1 rounded-full border border-grey-200 bg-white px-3 py-1 text-sm text-grey-800",
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-dark",
);

// Formulaire commun à la création et à la modification d'une tâche
export default function TaskForm({ action, members, task, submitLabel, onSuccess }: TaskFormProps) {
  const [state, formAction, isPending] = useActionState(action, undefined);

  useEffect(() => {
    if (state?.success) onSuccess();
  }, [state, onSuccess]);

  // Valeurs initiales : saisie précédente en cas d'erreur, sinon la tâche existante
  const values = state?.values;
  const selectedAssignees = values
    ? values.assigneeIds.split(",")
    : (task?.assignees?.map((assignee) => assignee.user.id) ?? []);
  const selectedStatus = values?.status ?? task?.status ?? "TODO";
  const selectedPriority = values?.priority ?? task?.priority ?? "MEDIUM";

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6">
      {!state?.success && <FormMessage message={state?.message} />}

      <FormField
        label="Titre"
        name="title"
        defaultValue={values?.title ?? task?.title}
        errors={state?.fieldErrors?.title}
      />
      <FormField
        label="Description"
        name="description"
        multiline
        required={false}
        defaultValue={values?.description ?? task?.description ?? ""}
        errors={state?.fieldErrors?.description}
      />
      <FormField
        label="Échéance"
        name="dueDate"
        type="date"
        min={getTodayDate()}
        defaultValue={values?.dueDate ?? task?.dueDate?.slice(0, 10)}
        errors={state?.fieldErrors?.dueDate}
      />
      {/* Échéance d'origine : une tâche déjà en retard peut être modifiée sans changer sa date */}
      {task?.dueDate && (
        <input type="hidden" name="previousDueDate" value={task.dueDate.slice(0, 10)} />
      )}

      {/* fieldset + legend : regroupe des cases à cocher sous un même intitulé (accessibilité) */}
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-2 text-sm text-grey-950">Assigné à</legend>
        <div className="flex flex-wrap gap-2">
          {members.map((member) => (
            <label
              key={member.id}
              className={clsx(
                choiceStyles,
                "has-checked:border-brand-dark has-checked:bg-brand-light",
              )}
            >
              <input
                type="checkbox"
                name="assigneeIds"
                value={member.id}
                defaultChecked={selectedAssignees.includes(member.id)}
                className="sr-only"
              />
              {getDisplayName(member)}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-2 text-sm text-grey-950">Statut :</legend>
        <div className="flex flex-wrap gap-2">
          {VISIBLE_STATUSES.map((status) => (
            <label key={status} className={clsx(choiceStyles, STATUS_CHECKED[status])}>
              <input
                type="radio"
                name="status"
                value={status}
                defaultChecked={selectedStatus === status}
                className="sr-only"
              />
              {STATUS_LABELS[status]}
            </label>
          ))}
        </div>
        {state?.fieldErrors?.status && (
          <p className="text-sm text-error-text">{state.fieldErrors.status[0]}</p>
        )}
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor="field-priority" className="text-sm text-grey-950">
          Priorité
        </label>
        <div className="relative">
          <select
            id="field-priority"
            name="priority"
            defaultValue={selectedPriority}
            className={clsx(inputStyles, "h-[53px] appearance-none pr-10")}
          >
            {(Object.keys(PRIORITY_LABELS) as TaskPriority[]).map((priority) => (
              <option key={priority} value={priority}>
                {PRIORITY_LABELS[priority]}
              </option>
            ))}
          </select>
          <Icon
            name="chevronDown"
            size={16}
            className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-grey-600"
          />
        </div>
      </div>

      <Button type="submit" disabled={isPending} className="mt-4 self-start">
        {isPending ? "Enregistrement…" : submitLabel}
      </Button>
    </form>
  );
}
