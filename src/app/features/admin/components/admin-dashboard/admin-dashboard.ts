import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ProjectService } from '../../../../core/services/project.service';
import { UserService } from '../../../../core/services/user.service';
import { PageTitle } from '../../../../shared/components/page-title/page-title';
import { SummaryTile } from '../../../../shared/components/summary-tile/summary-tile';
import { daysUntil } from '../../../../shared/utils/dates';
import { AdminNav } from '../admin-nav/admin-nav';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CurrencyPipe, PageTitle, SummaryTile, AdminNav],
  template: `
    <app-page-title title="Administration" subtitle="La santé de l’espace de travail en un coup d’œil." />
    <app-admin-nav />
    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      <app-summary-tile icon="folder" [value]="projects().length" label="Projets" tone="mist" />
      <app-summary-tile icon="users" [value]="activeUsers()" label="Membres actifs" tone="mint" />
      <app-summary-tile icon="flag" [value]="lateTasks()" label="Tâches en retard" tone="blush" />
      <app-summary-tile icon="clock" [value]="unassigned()" label="Tâches non assignées" tone="sun" />
    </div>
    <p class="card mt-5 text-sm">
      Budget total engagé :
      <strong class="text-lg">{{ budget() | currency: 'TND' : 'code' : '1.0-0' }}</strong>
    </p>
  `,
})
export class AdminDashboard {
  projects = inject(ProjectService).projects;
  private users = inject(UserService).users;

  private tasks = computed(() => this.projects().flatMap((p) => p.tasks));

  budget = computed(() => this.projects().reduce((sum, p) => sum + p.budget, 0));
  activeUsers = computed(() => this.users().filter((u) => u.active).length);
  unassigned = computed(() => this.tasks().filter((t) => t.assigneeId === undefined).length);
  lateTasks = computed(
    () =>
      this.tasks().filter((t) => t.status !== 'Terminé' && t.dueDate && daysUntil(t.dueDate) < 0)
        .length,
  );
}
