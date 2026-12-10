import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, finalize, map, tap } from 'rxjs';
import { Project } from '../../features/projects/models/project.model';
import { API_URL, Id, withId } from '../api';
import { failWith } from '../utils/save';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private http = inject(HttpClient);

  // Random id, used to check that every component receives the same instance.
  readonly instanceId = Math.random().toString(36).slice(2, 8);

  // State shared by every component that injects the service. Only the service can write it.
  private readonly _projects = signal<Project[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly projects = this._projects.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  constructor() {
    console.log(`ProjectService créé (id : ${this.instanceId})`);
    // The service is a singleton: the projects are loaded once for the whole application.
    this.loadProjects();
  }

  getProjects(): Observable<Project[]> {
    return this.http
      .get<Project[]>(`${API_URL}/projects`)
      .pipe(map((projects) => projects.map(withId)));
  }

  // Also refreshes the shared signal with the project received.
  getProjectById(id: Id): Observable<Project> {
    return this.http.get<Project>(`${API_URL}/projects/${id}`).pipe(
      map(withId),
      tap((project) => this.store(project)),
    );
  }

  loadProjects(): void {
    this._loading.set(true);
    this._error.set(null);

    this.getProjects()
      .pipe(finalize(() => this._loading.set(false)))
      .subscribe({
        next: (projects) => this._projects.set(projects),
        error: () =>
          this._error.set(
            'Impossible de charger les projets. Vérifiez que l’API est lancée (npm run api).',
          ),
      });
  }

  // The id is chosen by json-server.
  addProject(project: Omit<Project, 'id'>): Observable<Project> {
    return this.http.post<Project>(`${API_URL}/projects`, project).pipe(
      map(withId),
      tap((created) => this.store(created)),
      catchError(failWith('Impossible d’ajouter le projet.')),
    );
  }

  // PATCH: only the fields given are changed.
  updateProject(id: Id, changes: Partial<Project>): Observable<Project> {
    return this.http.patch<Project>(`${API_URL}/projects/${id}`, changes).pipe(
      map(withId),
      tap((updated) => this.store(updated)),
      catchError(failWith('Impossible d’enregistrer le projet.')),
    );
  }

  deleteProject(id: Id): Observable<unknown> {
    return this.http.delete(`${API_URL}/projects/${id}`).pipe(
      tap(() => this._projects.update((projects) => projects.filter((p) => p.id !== id))),
      catchError(failWith('Impossible de supprimer le projet.')),
    );
  }

  // Immutable update of the signal: replaces the project, or appends it when it is new.
  private store(project: Project): void {
    this._projects.update((projects) =>
      projects.some((p) => p.id === project.id)
        ? projects.map((p) => (p.id === project.id ? project : p))
        : [...projects, project],
    );
  }
}
