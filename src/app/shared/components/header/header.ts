import { Component, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { FavoritesService } from '../../../core/services/favorites.service';
import { ThemeService } from '../../../core/services/theme.service';
import { User } from '../../../features/users/models/user.model';
import { Avatar } from '../avatar/avatar';
import { Icon } from '../icon/icon';
import { Logo } from '../logo/logo';
import { NavLinks } from '../nav-links/nav-links';

@Component({
  selector: 'app-header',
  imports: [RouterLink, Icon, Avatar, Logo, NavLinks],
  host: { class: 'block' },
  templateUrl: './header.html',
})
export class Header {
  private router = inject(Router);
  authService = inject(AuthService);
  favoritesService = inject(FavoritesService);
  themeService = inject(ThemeService);

  // Title of the current route.
  pageTitle = input('');
  currentUser = input<User | undefined>();

  today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  toggleAdmin(): void {
    this.authService.toggleAdmin();
    // Losing the rights while on an admin page: leave it.
    if (!this.authService.isAdmin() && this.router.url.startsWith('/admin')) {
      this.router.navigate(['/projects']);
    }
  }
}
