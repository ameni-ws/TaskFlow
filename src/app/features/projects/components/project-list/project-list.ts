import { Component, computed, inject, signal } from '@angular/core';
import { FavoritesService } from '../../../../core/services/favorites.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { ProjectService } from '../../../../core/services/project.service';
import { RecentProjectsService } from '../../../../core/services/recent-projects.service';
import { UserService } from '../../../../core/services/user.service';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { Modal } from '../../../../shared/components/modal/modal';
import { RequestState } from '../../../../shared/components/request-state/request-state';
import { SearchBox } from '../../../../shared/components/search-box/search-box';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { Project, ProjectStatus } from '../../models/project.model';
import { ProjectTaskRef, ProjectTaskStatusChange, TaskFilter } from '../../models/task.model';
import { ProjectCard } from '../project-card/project-card';
import { TaskList } from '../task-list/task-list';

@Component({
  selector: 'app-project-list',
  imports: [SearchBox, ProjectCard, EmptyState, Modal, TaskList, StatusBadge, RequestState],
  templateUrl: './project-list.html',
})
export class ProjectList {
  projectService = inject(ProjectService);
  private userService = inject(UserService);
  private favoritesService = inject(FavoritesService);
  private recentProjectsService = inject(RecentProjectsService);
  private notificationService = inject(NotificationService);

  // Read directly from the services: no local copy to keep in sync.
  projects = this.projectService.projects;
  users = this.userService.users;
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

  onProjectSelected(project: Project): void {
    this.selectedProjectId.set(project.id);
    this.recentProjectsService.add(project.id);
  }

  onProjectDelete(project: Project): void {
    this.projectService.deleteProject(project.id);
    this.favoritesService.remove(project.id);
    this.recentProjectsService.remove(project.id);
    this.notificationService.show(`Projet « ${project.name} » supprimé`);
  }

  onTaskStatusChange(change: ProjectTaskStatusChange): void {
    this.projectService.changeTaskStatus(change);
  }

  onTaskDelete(task: ProjectTaskRef): void {
    this.projectService.deleteTask(task);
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
