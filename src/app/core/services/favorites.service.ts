import { Injectable, computed, effect, signal } from '@angular/core';
import { Id } from '../api';

const STORAGE_KEY = 'taskflow-favorites';

// Ids of the favorite projects, shared by the project cards, the navbar and the favorites page.
@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly _ids = signal<Id[]>(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]'));

  readonly ids = this._ids.asReadonly();
  readonly count = computed(() => this._ids().length);

  constructor() {
    // Remembered, so /favorites is not empty after a reload.
    effect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(this._ids())));
  }

  isFavorite(projectId: Id): boolean {
    return this._ids().includes(projectId);
  }

  toggle(projectId: Id): void {
    this._ids.update((ids) =>
      ids.includes(projectId) ? ids.filter((id) => id !== projectId) : [...ids, projectId],
    );
  }

  remove(projectId: Id): void {
    this._ids.update((ids) => ids.filter((id) => id !== projectId));
  }
}
