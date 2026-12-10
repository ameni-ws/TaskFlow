import { Id } from '../../../core/api';
import { Project } from '../../projects/models/project.model';
import { Task } from '../../projects/models/task.model';

export interface ProjectTasks {
  projectId: Id;
  projectName: string;
  tasks: Task[];
}

// The tasks assigned to a user, grouped by project (projects without any are left out).
export function groupTasksByProject(projects: Project[], userId: number): ProjectTasks[] {
  return projects
    .map((project) => ({
      projectId: project.id,
      projectName: project.name,
      tasks: project.tasks.filter((task) => task.assigneeId === userId),
    }))
    .filter((group) => group.tasks.length > 0);
}
