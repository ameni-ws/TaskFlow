import { Injectable, inject } from '@angular/core';
import { filter, switchMap } from 'rxjs';
import { Project } from '../../features/projects/models/project.model';
import { Task, TaskStatus } from '../../features/projects/models/task.model';
import { injectSave } from '../utils/save';
import { ConfirmService } from './confirm.service';
import { FavoritesService } from './favorites.service';
import { ProjectService } from './project.service';
import { RecentProjectsService } from './recent-projects.service';
import { TaskService } from './task.service';

// What the user can do from a project card, the detail page or the admin pages.
// Every deletion is confirmed first.
@Injectable({ providedIn: 'root' })
export class ProjectActions {
  private confirmService = inject(ConfirmService);
  private projectService = inject(ProjectService);
  private taskService = inject(TaskService);
  private favoritesService = inject(FavoritesService);
  private recentProjectsService = inject(RecentProjectsService);
  private save = injectSave();

  deleteProject(project: Project, onDeleted?: () => void): void {
    const request = this.confirmService
      .ask({
        title: 'Supprimer le projet ?',
        message: `« ${project.name} » et ses ${project.tasks.length} tâche(s) seront supprimés définitivement.`,
        confirmLabel: 'Supprimer le projet',
      })
      .pipe(
        filter(Boolean),
        switchMap(() => this.projectService.deleteProject(project.id)),
      );

    this.save.run(request, `Projet « ${project.name} » supprimé`, () => {
      this.favoritesService.remove(project.id);
      this.recentProjectsService.remove(project.id);
      onDeleted?.();
    });
  }

  deleteTask(task: Task): void {
    const request = this.confirmService
      .ask({
        title: 'Supprimer la tâche ?',
        message: `« ${task.title} » sera supprimée définitivement.`,
        confirmLabel: 'Supprimer la tâche',
      })
      .pipe(
        filter(Boolean),
        switchMap(() => this.taskService.deleteTask(task.id)),
      );

    this.save.run(request, `Tâche « ${task.title} » supprimée`);
  }

  changeTaskStatus(taskId: number, status: TaskStatus): void {
    this.save.run(this.taskService.updateTask(taskId, { status }), `Tâche passée à « ${status} »`);
  }
}
