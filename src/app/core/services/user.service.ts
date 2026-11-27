import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, finalize, map } from 'rxjs';
import { User } from '../../features/users/models/user.model';
import { API_URL, withNumericId } from '../api';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);

  // Random id, used to check that every component receives the same instance.
  readonly instanceId = Math.random().toString(36).slice(2, 8);

  private readonly _users = signal<User[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly users = this._users.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  constructor() {
    console.log(`UserService créé (id : ${this.instanceId})`);
    this.loadUsers();
  }

  getUsers(): Observable<User[]> {
    return this.http
      .get<User[]>(`${API_URL}/users`)
      .pipe(map((users) => users.map(withNumericId)));
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${API_URL}/users/${id}`).pipe(map(withNumericId));
  }

  loadUsers(): void {
    this._loading.set(true);
    this._error.set(null);

    this.getUsers()
      .pipe(finalize(() => this._loading.set(false)))
      .subscribe({
        next: (users) => this._users.set(users),
        error: () =>
          this._error.set(
            'Impossible de charger les utilisateurs. Vérifiez que l’API est lancée (npm run api).',
          ),
      });
  }
}
