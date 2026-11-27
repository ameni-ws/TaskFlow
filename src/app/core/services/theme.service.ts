import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'taskflow-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private document = inject(DOCUMENT);

  private readonly _theme = signal<Theme>(
    localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light',
  );
  readonly theme = this._theme.asReadonly();

  constructor() {
    // Applies the theme to <html> and remembers it, each time the signal changes.
    effect(() => {
      const theme = this._theme();
      this.document.documentElement.classList.toggle('dark', theme === 'dark');
      localStorage.setItem(STORAGE_KEY, theme);
    });
  }

  toggle(): void {
    this._theme.update((theme) => (theme === 'light' ? 'dark' : 'light'));
  }
}
