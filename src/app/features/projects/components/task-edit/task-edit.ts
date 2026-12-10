import { Component, computed, inject, input, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { TaskService } from '../../../../core/services/task.service';
import { injectSave } from '../../../../core/utils/save';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { TaskForm } from '../../../tasks/components/task-form/task-form';
import { Project } from '../../models/project.model';
import { TaskDraft } from '../../models/task.model';

// Child route of ProjectDetails.
@Component({
  selector: 'app-task-edit',
  imports: [TaskForm, EmptyState],
  host: { class: 'block' },
  template: `
    @if (task(); as current) {
      <app-task-form
        [task]="current"
        [saving]="save.saving()"
        (submitted)="update(current.id, $event)"
        (cancelled)="close()"
      />
    } @else {
      <app-empty-state message="Tâche introuvable dans ce projet." [compact]="true" />
    }
  `,
})
export class TaskEdit {
  private router = inject(Router);
  private taskService = inject(TaskService);
  save = injectSave();
  private form = viewChild(TaskForm);

  // `project` is inherited from the parent route, `taskId` comes from the URL.
  project = input.required<Project>();
  taskId = input.required<string>();

  task = computed(() => this.project().tasks.find((task) => task.id === Number(this.taskId())));

  update(id: number, draft: TaskDraft): void {
    const request = this.taskService.updateTask(id, draft);
    this.save.run(request, `Tâche « ${draft.title} » modifiée`, () => {
      this.form()?.reset();
      this.close();
    });
  }

  close(): void {
    this.router.navigate(['/projects', this.project().id]);
  }
}
