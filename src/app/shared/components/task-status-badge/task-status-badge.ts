import { Component, computed, input } from '@angular/core';
import { TaskStatus } from '../../../features/projects/models/task.model';
import { statusVariant } from '../../utils/status';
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

  variant = computed(() => statusVariant(this.status()));
}
