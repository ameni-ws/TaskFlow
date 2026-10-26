import { Task } from './task.model';

export type ProjectStatus = 'En attente' | 'En cours' | 'Terminé';

export interface Project {
  id: number;
  name: string;
  description: string;
  status: ProjectStatus;
  startDate: string; // 'YYYY-MM-DD'
  budget: number; // TND
  tasks: Task[];
}
