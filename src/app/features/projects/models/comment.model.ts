import { Id } from '../../../core/api';

export interface ProjectComment {
  id: Id;
  projectId: Id;
  author: string;
  email: string;
  content: string;
  date: string; // ISO date and time
}
