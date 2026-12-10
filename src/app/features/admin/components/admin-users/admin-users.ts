import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserService } from '../../../../core/services/user.service';
import { Avatar } from '../../../../shared/components/avatar/avatar';
import { PageTitle } from '../../../../shared/components/page-title/page-title';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { AdminNav } from '../admin-nav/admin-nav';

@Component({
  selector: 'app-admin-users',
  imports: [RouterLink, Avatar, PageTitle, StatusBadge, AdminNav],
  template: `
    <app-page-title title="Gestion des utilisateurs" subtitle="Les comptes de l’équipe." />
    <app-admin-nav />
    <ul class="card divide-y divide-line">
      @for (user of users(); track user.id) {
        <li class="flex flex-wrap items-center gap-3 py-3">
          <app-avatar [user]="user" [large]="true" />
          <div class="mr-auto">
            <a [routerLink]="['/users', user.id]" class="font-bold hover:text-primary">
              {{ user.name }}
            </a>
            <p class="text-xs text-muted-ink">{{ user.email }}</p>
          </div>
          <span class="text-sm text-muted-ink">{{ user.role }}</span>
          <app-status-badge
            [label]="user.active ? 'Actif' : 'Inactif'"
            [variant]="user.active ? 'done' : 'off'"
          />
        </li>
      }
    </ul>
  `,
})
export class AdminUsers {
  users = inject(UserService).users;
}
