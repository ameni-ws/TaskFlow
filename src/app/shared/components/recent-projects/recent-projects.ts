import { Component, inject } from '@angular/core';
import { RecentProjectsService } from '../../../core/services/recent-projects.service';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-recent-projects',
  imports: [Icon],
  host: { class: 'block' },
  template: `
    <p class="mb-2 px-3 text-xs font-extrabold tracking-wide text-muted-ink">CONSULTÉS RÉCEMMENT</p>
    <ul class="flex flex-col gap-1">
      @for (project of recentProjectsService.projects(); track project.id) {
        <li class="flex items-center gap-2 px-3 py-1 text-sm text-muted-ink" [title]="project.name">
          <app-icon name="clock" [size]="14" />
          <span class="truncate">{{ project.name }}</span>
        </li>
      } @empty {
        <li class="px-3 text-xs text-muted-ink">Aucun projet consulté.</li>
      }
    </ul>
  `,
})
export class RecentProjects {
  recentProjectsService = inject(RecentProjectsService);
}
