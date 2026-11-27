import { Component, inject, input } from '@angular/core';
import { FavoritesService } from '../../../core/services/favorites.service';
import { ThemeService } from '../../../core/services/theme.service';
import { User } from '../../../features/users/models/user.model';
import { Avatar } from '../avatar/avatar';
import { Icon } from '../icon/icon';
import { ViewMode } from '../view-toggle/view-toggle';

@Component({
  selector: 'app-header',
  imports: [Icon, Avatar],
  host: { class: 'block' },
  templateUrl: './header.html',
})
export class Header {
  favoritesService = inject(FavoritesService);
  themeService = inject(ThemeService);

  view = input.required<ViewMode>();
  currentUser = input<User | undefined>();

  today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
