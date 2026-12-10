import { Id } from '../../../core/api';
import { Task } from './task.model';

export type ProjectStatus = 'En attente' | 'En cours' | 'Terminé';

export interface Project {
  id: Id;
  name: string;
  description: string;
  status: ProjectStatus;
  startDate: string; // 'YYYY-MM-DD'
  budget: number; // TND
  tasks: Task[];
}

// The fields of the project form.
export type ProjectDraft = Pick<Project, 'name' | 'description' | 'status' | 'startDate'> & {
  budget: number | null;
};
