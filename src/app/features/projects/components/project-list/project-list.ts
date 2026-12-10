import { Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ProjectService } from '../../../../core/services/project.service';
import { Overview } from '../../../../shared/components/overview/overview';
import { PageTitle } from '../../../../shared/components/page-title/page-title';
import { SearchBox } from '../../../../shared/components/search-box/search-box';
import { TaskFilter } from '../../models/task.model';
import { ProjectGrid } from '../project-grid/project-grid';

@Component({
  selector: 'app-project-list',
  imports: [RouterLink, PageTitle, Overview, SearchBox, ProjectGrid],
  templateUrl: './project-list.html',
})
export class ProjectList {
  private router = inject(Router);
  projectService = inject(ProjectService);

  // ?q=... in the URL: the search survives a reload and can be shared.
  q = input<string>();

  searchTerm = computed(() => this.q() ?? '');
  taskFilter = signal<TaskFilter>('all');
  readonly taskFilters: { value: TaskFilter; label: string }[] = [
    { value: 'all', label: 'Toutes les tâches' },
    { value: 'En cours', label: 'En cours' },
    { value: 'Terminé', label: 'Terminées' },
  ];

  filteredProjects = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    return this.projectService
      .projects()
      .filter((project) => project.name.toLowerCase().includes(term));
  });

  onSearch(term: string): void {
    // replaceUrl: one history entry for the whole search, not one per letter.
    this.router.navigate([], { queryParams: { q: term || null }, replaceUrl: true });
  }
}
