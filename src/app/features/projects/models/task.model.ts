export type TaskPriority = 'Haute' | 'Moyenne' | 'Basse';
export type TaskStatus = 'En attente' | 'En cours' | 'Terminé';

export interface Task {
  id: number;
  title: string;
  priority: TaskPriority;
  status: TaskStatus;
  assigneeId?: number;
  dueDate?: string; // 'YYYY-MM-DD'
  description?: string;
}

// Task filter used in ProjectList: everything, or a single status.
export type TaskFilter = 'all' | TaskStatus;

// Event sent up from TaskList when a task changes status.
export interface TaskStatusChange {
  taskId: number;
  status: TaskStatus;
}

// Same event once ProjectCard has added the project it belongs to.
export interface ProjectTaskStatusChange extends TaskStatusChange {
  projectId: number;
}

// Identifies one task inside one project (used by the delete event).
export interface ProjectTaskRef {
  projectId: number;
  taskId: number;
}
