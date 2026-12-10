import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectActions } from '../../../../core/services/project-actions.service';
import { ProjectService } from '../../../../core/services/project.service';
import { PageTitle } from '../../../../shared/components/page-title/page-title';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { statusVariant } from '../../../../shared/utils/status';
import { AdminNav } from '../admin-nav/admin-nav';

@Component({
  selector: 'app-admin-projects',
  imports: [CurrencyPipe, RouterLink, PageTitle, StatusBadge, AdminNav],
  template: `
    <app-page-title title="Gestion des projets" subtitle="Modifier ou supprimer les projets." />
    <app-admin-nav />
    <ul class="card divide-y divide-line">
      @for (project of projects(); track project.id) {
        <li class="flex flex-wrap items-center gap-3 py-3">
          <a [routerLink]="['/projects', project.id]" class="mr-auto font-bold hover:text-primary">
            {{ project.name }}
          </a>
          <span class="text-sm text-muted-ink">
            {{ project.budget | currency: 'TND' : 'code' : '1.0-0' }}
          </span>
          <app-status-badge [label]="project.status" [variant]="statusVariant(project.status)" />
          <a [routerLink]="['/projects', project.id, 'edit']" class="btn btn-secondary">Modifier</a>
          <button type="button" class="btn btn-danger" (click)="actions.deleteProject(project)">
            Supprimer
          </button>
        </li>
      }
    </ul>
  `,
})
export class AdminProjects {
  projects = inject(ProjectService).projects;
  actions = inject(ProjectActions);
  readonly statusVariant = statusVariant;
}
