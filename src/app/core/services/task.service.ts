import { Injectable, inject } from '@angular/core';
import { Observable, catchError, switchMap } from 'rxjs';
import { Project } from '../../features/projects/models/project.model';
import { Task, TaskDraft } from '../../features/projects/models/task.model';
import { Id } from '../api';
import { failWith } from '../utils/save';
import { ProjectService } from './project.service';

// In db.json the tasks live inside their project: every change is a PATCH of that project.
@Injectable({ providedIn: 'root' })
export class TaskService {
  private projectService = inject(ProjectService);

  addTask(projectId: Id, task: TaskDraft): Observable<Project> {
    return this.patchTasks(
      (project) => project.id === projectId,
      (tasks, nextId) => [...tasks, { ...task, id: nextId }],
    );
  }

  updateTask(id: number, changes: Partial<Task>): Observable<Project> {
    return this.patchTasks(
      (project) => project.tasks.some((task) => task.id === id),
      (tasks) => tasks.map((task) => (task.id === id ? { ...task, ...changes, id } : task)),
    );
  }

  deleteTask(id: number): Observable<Project> {
    return this.patchTasks(
      (project) => project.tasks.some((task) => task.id === id),
      (tasks) => tasks.filter((task) => task.id !== id),
    );
  }

  // Reads the current data from the server, builds a new task array and saves it.
  private patchTasks(
    owns: (project: Project) => boolean,
    change: (tasks: Task[], nextId: number) => Task[],
  ): Observable<Project> {
    return this.projectService.getProjects().pipe(
      switchMap((projects) => {
        const project = projects.find(owns);
        if (!project) {
          throw new Error('Projet introuvable.');
        }
        // Task ids are unique across all the projects.
        const ids = projects.flatMap((p) => p.tasks.map((task) => task.id));
        const nextId = Math.max(0, ...ids) + 1;
        return this.projectService.updateProject(project.id, {
          tasks: change(project.tasks, nextId),
        });
      }),
      catchError(failWith('Impossible d’enregistrer la tâche.')),
    );
  }
}
