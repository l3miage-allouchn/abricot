import type { Task, TaskPriority, TaskStatus } from "@/types/api";

export const STATUS_LABELS: Record<TaskStatus, string> = {
  TODO: "À faire",
  IN_PROGRESS: "En cours",
  DONE: "Terminée",
  CANCELLED: "Annulée",
};

// Statuts proposés à l'utilisateur (la spec n'utilise pas "Annulée")
export const VISIBLE_STATUSES: TaskStatus[] = ["TODO", "IN_PROGRESS", "DONE"];

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  URGENT: "Urgente",
  HIGH: "Haute",
  MEDIUM: "Moyenne",
  LOW: "Basse",
};

// Plus le nombre est petit, plus c'est urgent
const PRIORITY_RANK: Record<TaskPriority, number> = { URGENT: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };

// Une tâche terminée ou annulée n'est plus urgente
export function isActive(task: Task): boolean {
  return task.status === "TODO" || task.status === "IN_PROGRESS";
}

/**
 * Compare deux tâches selon leur urgence (négatif si a est plus urgente que b) :
 * d'abord les tâches actives, puis la priorité, puis l'échéance la plus proche.
 * Le tri du back-end étant alphabétique (HIGH, LOW, MEDIUM, URGENT), on le refait ici.
 */
export function compareByUrgency(a: Task, b: Task): number {
  if (isActive(a) !== isActive(b)) return isActive(a) ? -1 : 1;
  const byPriority = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
  if (byPriority !== 0) return byPriority;
  const dueA = a.dueDate ? Date.parse(a.dueDate) : Infinity;
  const dueB = b.dueDate ? Date.parse(b.dueDate) : Infinity;
  return dueA - dueB;
}

export function sortByUrgency(tasks: Task[]): Task[] {
  return [...tasks].sort(compareByUrgency);
}

// Vrai si l'échéance tombe dans le mois en cours (vue Kanban du tableau de bord)
export function isDueThisMonth(task: Task, now = new Date()): boolean {
  if (!task.dueDate) return false;
  const due = new Date(task.dueDate);
  return due.getUTCFullYear() === now.getUTCFullYear() && due.getUTCMonth() === now.getUTCMonth();
}

// Filtre par statut et par texte recherché (titre ou description)
export function filterTasks(tasks: Task[], status?: string, query?: string): Task[] {
  const search = query?.trim().toLowerCase();
  return tasks.filter((task) => {
    if (status && task.status !== status) return false;
    if (search) {
      const text = `${task.title} ${task.description ?? ""}`.toLowerCase();
      if (!text.includes(search)) return false;
    }
    return true;
  });
}
