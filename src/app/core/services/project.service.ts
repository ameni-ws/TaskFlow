import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, finalize, map } from 'rxjs';
import { Project } from '../../features/projects/models/project.model';
import { ProjectTaskRef, ProjectTaskStatusChange } from '../../features/projects/models/task.model';
import { API_URL, withNumericId } from '../api';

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
      .pipe(map((projects) => projects.map(withNumericId)));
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

  // The changes below are kept in memory only: db.json is not modified.
  deleteProject(projectId: number): void {
    this._projects.update((projects) => projects.filter((project) => project.id !== projectId));
  }

  // Immutable update: new array, new project and new task objects, nothing is mutated.
  changeTaskStatus({ projectId, taskId, status }: ProjectTaskStatusChange): void {
    this._projects.update((projects) =>
      projects.map((project) =>
        project.id !== projectId
          ? project
          : {
              ...project,
              tasks: project.tasks.map((task) => (task.id === taskId ? { ...task, status } : task)),
            },
      ),
    );
  }

  // Immutable removal of one task from one project.
  deleteTask({ projectId, taskId }: ProjectTaskRef): void {
    this._projects.update((projects) =>
      projects.map((project) =>
        project.id !== projectId
          ? project
          : { ...project, tasks: project.tasks.filter((task) => task.id !== taskId) },
      ),
    );
  }
}
