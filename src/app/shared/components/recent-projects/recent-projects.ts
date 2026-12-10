import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RecentProjectsService } from '../../../core/services/recent-projects.service';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-recent-projects',
  imports: [RouterLink, Icon],
  host: { class: 'block' },
  template: `
    <p class="mb-2 px-3 text-xs font-extrabold tracking-wide text-muted-ink">CONSULTÉS RÉCEMMENT</p>
    <ul class="flex flex-col gap-1">
      @for (project of recentProjectsService.projects(); track project.id) {
        <li>
          <a
            [routerLink]="['/projects', project.id]"
            class="flex items-start gap-2 px-3 py-1 text-sm text-muted-ink hover:text-primary"
          >
            <app-icon class="mt-0.5" name="clock" [size]="14" />
            <span class="min-w-0 break-words">{{ project.name }}</span>
          </a>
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
