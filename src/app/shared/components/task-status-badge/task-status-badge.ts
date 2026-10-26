import { Component, computed, input } from '@angular/core';
import { TaskStatus } from '../../../features/projects/models/task.model';
import { StatusBadge } from '../status-badge/status-badge';

// Reusable badge for a task status; wraps the generic StatusBadge.
@Component({
  selector: 'app-task-status-badge',
  imports: [StatusBadge],
  host: { class: 'inline-flex' },
  template: `<app-status-badge [label]="status()" [variant]="variant()" />`,
})
export class TaskStatusBadge {
  status = input.required<TaskStatus>();

  variant = computed<'done' | 'doing' | 'todo'>(() => {
    switch (this.status()) {
      case 'Terminé':
        return 'done';
      case 'En cours':
        return 'doing';
      default:
        return 'todo';
    }
  });
}
