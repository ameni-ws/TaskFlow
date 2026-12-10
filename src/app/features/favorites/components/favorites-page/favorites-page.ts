import { Component, computed, inject } from '@angular/core';
import { FavoritesService } from '../../../../core/services/favorites.service';
import { ProjectService } from '../../../../core/services/project.service';
import { PageTitle } from '../../../../shared/components/page-title/page-title';
import { ProjectGrid } from '../../../projects/components/project-grid/project-grid';

@Component({
  selector: 'app-favorites-page',
  imports: [PageTitle, ProjectGrid],
  template: `
    <app-page-title title="Mes favoris" subtitle="Les projets à garder à portée de main." />
    <app-project-grid
      [projects]="favorites()"
      emptyMessage="Aucun favori pour le moment : cliquez sur ☆ sur un projet."
    />
  `,
})
export class FavoritesPage {
  private favoritesService = inject(FavoritesService);
  private projects = inject(ProjectService).projects;

  favorites = computed(() => this.projects().filter((p) => this.favoritesService.isFavorite(p.id)));
}
