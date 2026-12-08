import clsx from "clsx";
import type { ReactNode } from "react";
import { STATUS_LABELS } from "@/lib/tasks";
import type { TaskStatus } from "@/types/api";

export type TagColor = "green" | "red" | "orange" | "blue" | "brand" | "grey";

// Couleurs de texte foncées pour garder un contraste suffisant (AA) sur les fonds clairs
const COLOR_CLASSES: Record<TagColor, string> = {
  green: "bg-success-light text-[#1B7A43]",
  red: "bg-error-light text-[#C42B2B]",
  orange: "bg-warning-light text-[#9A5B00]",
  blue: "bg-info-light text-[#1D5BBF]",
  brand: "bg-brand-light text-brand-text",
  grey: "bg-grey-200 text-grey-800",
};

type TagProps = {
  color: TagColor;
  children: ReactNode;
  className?: string;
};

export default function Tag({ color, children, className }: TagProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-3 py-1 text-sm whitespace-nowrap",
        COLOR_CLASSES[color],
        className,
      )}
    >
      {children}
    </span>
  );
}

// Correspondance de la maquette : À faire = rouge, En cours = orange, Terminée = vert
const STATUS_COLORS: Record<TaskStatus, TagColor> = {
  TODO: "red",
  IN_PROGRESS: "orange",
  DONE: "green",
  CANCELLED: "grey",
};

export function StatusTag({ status }: { status: TaskStatus }) {
  return <Tag color={STATUS_COLORS[status]}>{STATUS_LABELS[status]}</Tag>;
}
