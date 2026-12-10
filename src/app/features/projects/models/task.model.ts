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

// A task as typed in the form, before it gets an id.
export type TaskDraft = Omit<Task, 'id'>;
