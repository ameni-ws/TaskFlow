import { Injectable, computed, inject, signal } from '@angular/core';
import { Project } from '../../features/projects/models/project.model';
import { Id } from '../api';
import { ProjectService } from './project.service';

const MAX_RECENT = 5;

// A service can inject another service: the projects come from ProjectService.
@Injectable({ providedIn: 'root' })
export class RecentProjectsService {
  private projectService = inject(ProjectService);

  // Only the ids are stored (most recent first), so the displayed projects are always up to date.
  private readonly ids = signal<Id[]>([]);

  readonly projects = computed(() => {
    const byId = new Map(this.projectService.projects().map((project) => [project.id, project]));
    return this.ids()
      .map((id) => byId.get(id))
      .filter((project): project is Project => project !== undefined);
  });

  // Moves the project to the top: no duplicates, 5 entries at most.
  add(projectId: Id): void {
    this.ids.update((ids) =>
      [projectId, ...ids.filter((id) => id !== projectId)].slice(0, MAX_RECENT),
    );
  }

  remove(projectId: Id): void {
    this.ids.update((ids) => ids.filter((id) => id !== projectId));
  }
}
