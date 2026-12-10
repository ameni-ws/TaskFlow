import {
  Component,
  ElementRef,
  OnChanges,
  SimpleChanges,
  afterNextRender,
  inject,
  input,
  output,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../../../core/services/user.service';
import { FormActions } from '../../../../shared/components/form-actions/form-actions';
import { ShowErrorDirective } from '../../../../shared/directives/show-error.directive';
import { todayIso } from '../../../../shared/utils/dates';
import {
  doneNeedsDueDateValidator,
  notBlankValidator,
  notPastDateValidator,
} from '../../../../shared/validators/validators';
import { Task, TaskDraft, TaskPriority, TaskStatus } from '../../../projects/models/task.model';

// Reactive form, for both creation and modification.
@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule, FormActions, ShowErrorDirective],
  host: { class: 'block' },
  templateUrl: './task-form.html',
})
export class TaskForm implements OnChanges {
  // Given by the parent in modification mode only.
  task = input<Task>();
  saving = input(false);

  submitted = output<TaskDraft>();
  cancelled = output<void>();

  users = inject(UserService).users;

  readonly priorities: TaskPriority[] = ['Haute', 'Moyenne', 'Basse'];
  readonly statuses: TaskStatus[] = ['En attente', 'En cours', 'Terminé'];
  readonly today = todayIso();

  private fb = inject(FormBuilder).nonNullable;

  form = this.fb.group(
    {
      title: ['', [Validators.required, Validators.minLength(3), notBlankValidator]],
      description: ['', Validators.maxLength(200)],
      priority: ['Moyenne' as TaskPriority, Validators.required],
      status: ['En attente' as TaskStatus, Validators.required],
      dueDate: ['', [Validators.required, notPastDateValidator(() => this.task()?.dueDate)]],
      assigneeId: this.fb.control<number | null>(null),
    },
    { validators: doneNeedsDueDateValidator },
  );

  constructor() {
    const host: HTMLElement = inject(ElementRef).nativeElement;
    // The form opens below the project details: bring it into view.
    afterNextRender(() => host.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['task']) {
      return;
    }
    this.form.reset();
    const task = this.task();
    if (task) {
      this.form.patchValue(task);
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { title, description, assigneeId, ...rest } = this.form.getRawValue();
    const draft: TaskDraft = {
      ...rest,
      title: title.trim(),
      description: description.trim() || undefined,
      assigneeId: assigneeId ?? undefined,
    };
    console.log('Tâche saisie :', draft);
    this.submitted.emit(draft);
  }

  // Called by the parent once the save has succeeded: a failed save keeps what was typed.
  reset(): void {
    this.form.reset();
  }
}
