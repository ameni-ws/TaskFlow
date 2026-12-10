import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-admin-nav',
  imports: [RouterLink, RouterLinkActive],
  host: { class: 'mb-6 block' },
  template: `
    <nav class="inline-flex gap-1 rounded-lg bg-line p-1">
      @for (link of links; track link.path) {
        <a
          [routerLink]="link.path"
          routerLinkActive="bg-white shadow-soft"
          [routerLinkActiveOptions]="{ exact: true }"
          class="rounded-md px-4 py-2 text-sm font-bold"
        >
          {{ link.label }}
        </a>
      }
    </nav>
  `,
})
export class AdminNav {
  readonly links = [
    { path: '/admin', label: 'Tableau de bord' },
    { path: '/admin/projects', label: 'Projets' },
    { path: '/admin/users', label: 'Utilisateurs' },
  ];
}
