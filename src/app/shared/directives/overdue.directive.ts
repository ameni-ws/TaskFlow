import { Directive, computed, input } from '@angular/core';
import { daysUntil } from '../utils/dates';

// Flags an element as "late": red tint + ring when the due date is in the past
// and the task is not finished. Usage: [appOverdue]="task.dueDate" [overdueDone]="isDone"
@Directive({
  selector: '[appOverdue]',
  exportAs: 'appOverdue',
  host: {
    '[class.bg-red-50]': 'isOverdue()',
    '[class.ring-1]': 'isOverdue()',
    '[class.ring-red-200]': 'isOverdue()',
  },
})
export class OverdueDirective {
  appOverdue = input<string | null | undefined>();
  overdueDone = input(false);

  isOverdue = computed(() => {
    const dueDate = this.appOverdue();
    return !!dueDate && !this.overdueDone() && daysUntil(dueDate) < 0;
  });
}
