import { Component, inject, input, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { TaskService } from '../../../../core/services/task.service';
import { injectSave } from '../../../../core/utils/save';
import { TaskForm } from '../../../tasks/components/task-form/task-form';
import { Project } from '../../models/project.model';
import { TaskDraft } from '../../models/task.model';

// Child route of ProjectDetails.
@Component({
  selector: 'app-task-create',
  imports: [TaskForm],
  host: { class: 'block' },
  template: `
    <app-task-form [saving]="save.saving()" (submitted)="add($event)" (cancelled)="close()" />
  `,
})
export class TaskCreate {
  private router = inject(Router);
  private taskService = inject(TaskService);
  save = injectSave();
  private form = viewChild.required(TaskForm);

  // Inherited from the parent route (paramsInheritanceStrategy: 'always').
  project = input.required<Project>();

  add(draft: TaskDraft): void {
    const request = this.taskService.addTask(this.project().id, draft);
    this.save.run(request, `Tâche « ${draft.title} » ajoutée`, () => {
      this.form().reset();
      this.close();
    });
  }

  close(): void {
    this.router.navigate(['/projects', this.project().id]);
  }
}
