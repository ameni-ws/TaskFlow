import { Injectable, computed, signal } from '@angular/core';

// Ids of the favorite projects, shared by the project cards and the header.
@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly _ids = signal<number[]>([]);

  readonly ids = this._ids.asReadonly();
  readonly count = computed(() => this._ids().length);

  isFavorite(projectId: number): boolean {
    return this._ids().includes(projectId);
  }

  toggle(projectId: number): void {
    this._ids.update((ids) =>
      ids.includes(projectId) ? ids.filter((id) => id !== projectId) : [...ids, projectId],
    );
  }

  remove(projectId: number): void {
    this._ids.update((ids) => ids.filter((id) => id !== projectId));
  }
}
