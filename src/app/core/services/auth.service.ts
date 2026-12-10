import { Injectable, effect, signal } from '@angular/core';

const STORAGE_KEY = 'taskflow-admin';

// Simulated authentication: a single "administrator" switch.
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _isAdmin = signal(sessionStorage.getItem(STORAGE_KEY) === 'true');
  readonly isAdmin = this._isAdmin.asReadonly();

  constructor() {
    effect(() => sessionStorage.setItem(STORAGE_KEY, String(this._isAdmin())));
  }

  toggleAdmin(): void {
    this._isAdmin.update((isAdmin) => !isAdmin);
  }
}
