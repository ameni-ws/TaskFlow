import { DatePipe, NgClass, NgStyle } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Id } from '../../../../core/api';
import { Avatar } from '../../../../shared/components/avatar/avatar';
import { Icon } from '../../../../shared/components/icon/icon';
import { TaskStatusBadge } from '../../../../shared/components/task-status-badge/task-status-badge';
import { HighlightDirective } from '../../../../shared/directives/highlight.directive';
import { OverdueDirective } from '../../../../shared/directives/overdue.directive';
import { TooltipDirective } from '../../../../shared/directives/tooltip.directive';
import { DeadlinePipe } from '../../../../shared/pipes/deadline.pipe';
import { TruncatePipe } from '../../../../shared/pipes/truncate.pipe';
import { User } from '../../../users/models/user.model';
import { Task, TaskPriority, TaskStatus } from '../../models/task.model';

// En attente -> En cours -> Terminé -> En attente
const NEXT_STATUS: Record<TaskStatus, TaskStatus> = {
  'En attente': 'En cours',
  'En cours': 'Terminé',
  Terminé: 'En attente',
};

// Progress bar under each task: how far along the status is.
const PROGRESS: Record<TaskStatus, { width: string; color: string }> = {
  'En attente': { width: '0%', color: '#9ca3af' },
  'En cours': { width: '50%', color: '#3b82f6' },
  Terminé: { width: '100%', color: '#22c55e' },
};

@Component({
  selector: 'app-task-item',
  imports: [
    RouterLink,
    NgClass,
    NgStyle,
    DatePipe,
    Avatar,
    Icon,
    TaskStatusBadge,
    TruncatePipe,
    DeadlinePipe,
    HighlightDirective,
    OverdueDirective,
    TooltipDirective,
  ],
  host: { class: 'block' },
  templateUrl: './task-item.html',
})
export class TaskItem {
  task = input.required<Task>();
  assignee = input<User | undefined>();
  showAssignee = input(true);
  // The action buttons are only shown where the parent handles the events.
  editable = input(false);
  // Short fixed-height version, used in the cards.
  compact = input(false);
  projectId = input<Id>();

  taskStatusChange = output<TaskStatus>();
  taskDelete = output<void>();

  progressStyle = computed(() => {
    const { width, color } = PROGRESS[this.task().status];
    return { width, 'background-color': color };
  });

  // Colour of the left border, chosen from the task status (used with ngClass).
  borderClass(status: TaskStatus): Record<string, boolean> {
    return {
      'border-l-green-500': status === 'Terminé',
      'border-l-blue-500': status === 'En cours',
      'border-l-gray-400': status === 'En attente',
    };
  }

  dotClass(status: TaskStatus): string {
    switch (status) {
      case 'Terminé':
        return 'border-mint-ink bg-mint text-mint-ink';
      case 'En cours':
        return 'border-primary text-primary';
      default:
        return 'border-line text-muted-ink';
    }
  }

  priorityClass(priority: TaskPriority): string {
    switch (priority) {
      case 'Haute':
        return 'text-blush-ink';
      case 'Moyenne':
        return 'text-sun-ink';
      default:
        return 'text-muted-ink';
    }
  }

  nextStatus(): TaskStatus {
    return NEXT_STATUS[this.task().status];
  }

  // Emit the new status; the task received as input is never modified here.
  changeStatus(): void {
    this.taskStatusChange.emit(this.nextStatus());
  }

  deleteTask(): void {
    this.taskDelete.emit();
  }
}
