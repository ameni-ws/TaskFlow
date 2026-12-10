import { Component, computed, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FavoritesService } from '../../../core/services/favorites.service';
import { ProjectService } from '../../../core/services/project.service';
import { UserService } from '../../../core/services/user.service';
import { Icon, IconName } from '../icon/icon';

interface NavLink {
  path: string;
  label: string;
  icon: IconName;
  exact: boolean;
  count?: number;
}

// The main menu, shared by the sidebar (desktop) and the top bar (mobile).
@Component({
  selector: 'app-nav-links',
  imports: [RouterLink, RouterLinkActive, Icon],
  host: { class: 'flex gap-2', '[class.flex-col]': 'vertical()', '[class.overflow-x-auto]': '!vertical()' },
  template: `
    @for (link of links(); track link.path) {
      <a
        [routerLink]="link.path"
        routerLinkActive="bg-primary-soft font-extrabold !text-primary"
        [routerLinkActiveOptions]="{ exact: link.exact }"
        ariaCurrentWhenActive="page"
        class="flex h-11 shrink-0 items-center gap-3 rounded-lg px-3 text-sm text-muted-ink transition hover:bg-primary-soft"
      >
        <app-icon [name]="link.icon" [size]="18" />
        <span>{{ link.label }}</span>
        @if (link.count !== undefined) {
          <span class="ml-auto rounded bg-white px-1.5 py-0.5 text-xs">{{ link.count }}</span>
        }
      </a>
    }
  `,
})
export class NavLinks {
  private projects = inject(ProjectService).projects;
  private users = inject(UserService).users;
  private favoritesService = inject(FavoritesService);

  vertical = input(true);

  links = computed<NavLink[]>(() => [
    // exact: otherwise the link stays active on /projects/new.
    { path: '/projects', label: 'Projets', icon: 'folder', exact: true, count: this.projects().length },
    { path: '/users', label: 'Utilisateurs', icon: 'users', exact: false, count: this.users().length },
    { path: '/favorites', label: 'Favoris', icon: 'flag', exact: false, count: this.favoritesService.count() },
    { path: '/admin', label: 'Admin', icon: 'database', exact: false },
  ]);
}
