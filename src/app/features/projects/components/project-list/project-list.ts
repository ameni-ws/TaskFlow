import { Component, computed, inject, signal } from '@angular/core';
import { ProjectService } from '../../../../core/services/project.service';
import { UserService } from '../../../../core/services/user.service';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { Modal } from '../../../../shared/components/modal/modal';
import { SearchBox } from '../../../../shared/components/search-box/search-box';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { User } from '../../../users/models/user.model';
import { Project, ProjectStatus } from '../../models/project.model';
import { ProjectTaskRef, ProjectTaskStatusChange, TaskFilter } from '../../models/task.model';
import { ProjectCard } from '../project-card/project-card';
import { TaskList } from '../task-list/task-list';

@Component({
  selector: 'app-project-list',
  imports: [SearchBox, ProjectCard, EmptyState, Modal, TaskList, StatusBadge],
  templateUrl: './project-list.html',
})
export class ProjectList {
  private projectService = inject(ProjectService);
  private userService = inject(UserService);

  projects = signal<Project[]>([]);
  users = signal<User[]>([]);
  searchTerm = signal('');
  taskFilter = signal<TaskFilter>('all');
  readonly taskFilters: { value: TaskFilter; label: string }[] = [
    { value: 'all', label: 'Toutes les tâches' },
    { value: 'En cours', label: 'En cours' },
    { value: 'Terminé', label: 'Terminées' },
  ];

  selectedProjectId = signal<number | null>(null);

  // Looked up from `projects` so the overlay always shows the latest version.
  selectedProject = computed(
    () => this.projects().find((project) => project.id === this.selectedProjectId()) ?? null,
  );

  filteredProjects = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    return this.projects().filter((project) => project.name.toLowerCase().includes(term));
  });

  constructor() {
    this.projectService.getProjects().subscribe((projects) => {
      this.projects.set(projects);
    });
    this.userService.getUsers().subscribe((users) => {
      this.users.set(users);
    });
  }

  onProjectSelected(project: Project): void {
    this.selectedProjectId.set(project.id);
  }

  // Immutable update: new array, new project and new task objects, nothing is mutated.
  onTaskStatusChange({ projectId, taskId, status }: ProjectTaskStatusChange): void {
    this.projects.update((projects) =>
      projects.map((project) =>
        project.id !== projectId
          ? project
          : {
              ...project,
              tasks: project.tasks.map((task) => (task.id === taskId ? { ...task, status } : task)),
            },
      ),
    );
  }

  // Immutable removal of one task from one project.
  onTaskDelete({ projectId, taskId }: ProjectTaskRef): void {
    this.projects.update((projects) =>
      projects.map((project) =>
        project.id !== projectId
          ? project
          : { ...project, tasks: project.tasks.filter((task) => task.id !== taskId) },
      ),
    );
  }

  closeDetails(): void {
    this.selectedProjectId.set(null);
  }

  statusVariant(status: ProjectStatus): 'done' | 'doing' | 'todo' {
    switch (status) {
      case 'Terminé':
        return 'done';
      case 'En cours':
        return 'doing';
      default:
        return 'todo';
    }
  }
}
