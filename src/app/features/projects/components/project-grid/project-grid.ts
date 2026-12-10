import { Component, inject, input } from '@angular/core';
import { ProjectService } from '../../../../core/services/project.service';
import { UserService } from '../../../../core/services/user.service';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { RequestState } from '../../../../shared/components/request-state/request-state';
import { Project } from '../../models/project.model';
import { TaskFilter } from '../../models/task.model';
import { ProjectCard } from '../project-card/project-card';

// The cards of a list of projects: used by ProjectList and FavoritesPage.
@Component({
  selector: 'app-project-grid',
  imports: [ProjectCard, EmptyState, RequestState],
  host: { class: 'block' },
  template: `
    <app-request-state
      [loading]="projectService.loading()"
      [error]="projectService.error()"
      (retry)="projectService.loadProjects()"
    />
    <div class="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      @for (project of projects(); track project.id) {
        <app-project-card [project]="project" [users]="users()" [taskFilter]="taskFilter()" />
      } @empty {
        @if (!projectService.loading() && !projectService.error()) {
          <div class="col-span-full">
            <app-empty-state [message]="emptyMessage()" />
          </div>
        }
      }
    </div>
  `,
})
export class ProjectGrid {
  projectService = inject(ProjectService);
  users = inject(UserService).users;

  projects = input.required<Project[]>();
  taskFilter = input<TaskFilter>('all');
  emptyMessage = input('Aucun projet trouvé.');
}
