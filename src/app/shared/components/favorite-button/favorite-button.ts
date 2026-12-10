import { Component, computed, inject, input } from '@angular/core';
import { Id } from '../../../core/api';
import { FavoritesService } from '../../../core/services/favorites.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-favorite-button',
  template: `
    <button
      type="button"
      (click)="toggle()"
      [attr.aria-label]="isFavorite() ? 'Retirer des favoris' : 'Ajouter aux favoris'"
      [attr.aria-pressed]="isFavorite()"
      class="grid size-8 place-items-center rounded-md text-lg leading-none transition hover:bg-sun"
      [class.text-amber-500]="isFavorite()"
      [class.text-muted-ink]="!isFavorite()"
    >
      {{ isFavorite() ? '★' : '☆' }}
    </button>
  `,
})
export class FavoriteButton {
  private favoritesService = inject(FavoritesService);
  private notificationService = inject(NotificationService);

  projectId = input.required<Id>();
  name = input.required<string>();

  isFavorite = computed(() => this.favoritesService.isFavorite(this.projectId()));

  toggle(): void {
    this.favoritesService.toggle(this.projectId());
    this.notificationService.show(
      this.isFavorite()
        ? `« ${this.name()} » ajouté aux favoris`
        : `« ${this.name()} » retiré des favoris`,
    );
  }
}
