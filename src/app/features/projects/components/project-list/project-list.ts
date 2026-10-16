import { Component, computed, inject, signal } from '@angular/core';
import { ProjectService } from '../../../../core/services/project.service';
import { UserService } from '../../../../core/services/user.service';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { Modal } from '../../../../shared/components/modal/modal';
import { SearchBox } from '../../../../shared/components/search-box/search-box';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { User } from '../../../users/models/user.model';
import { Project, ProjectStatus } from '../../models/project.model';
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
  selectedProject = signal<Project | null>(null);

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
    this.selectedProject.set(project);
  }

  closeDetails(): void {
    this.selectedProject.set(null);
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
