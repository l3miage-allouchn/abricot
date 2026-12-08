// Types des données renvoyées par l'API back-end (calqués sur le schéma Prisma)

// Format commun à toutes les réponses de l'API
export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
};

// Erreur de validation renvoyée champ par champ (ex. e-mail invalide)
export type FieldError = {
  field: string;
  message: string;
};

export type Role = "ADMIN" | "CONTRIBUTOR";
export type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE" | "CANCELLED";
export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export type User = {
  id: string;
  email: string;
  name: string | null;
};

export type ProjectMember = {
  id: string;
  role: Role;
  user: User;
};

export type Comment = {
  id: string;
  content: string;
  createdAt: string;
  author: User;
};

export type TaskAssignee = {
  id: string;
  user: User;
};

export type Task = {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  projectId: string;
  creator?: User;
  // Présents selon la route appelée
  project?: { id: string; name: string };
  assignees?: TaskAssignee[];
  comments?: Comment[];
};

export type Project = {
  id: string;
  name: string;
  description: string | null;
  ownerId: string;
  owner: User;
  members: ProjectMember[];
  // Présents selon la route appelée
  tasks?: Task[];
  // Nombre de tâches, renvoyé par GET /projects/:id
  _count?: { tasks: number };
  // Rôle de l'utilisateur connecté, renvoyé par GET /projects et GET /projects/:id
  userRole?: Role;
};
