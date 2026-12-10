import { Component, inject, input, output, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroupDirective, ReactiveFormsModule, Validators } from '@angular/forms';
import { Id } from '../../../../core/api';
import { CommentService } from '../../../../core/services/comment.service';
import { UserService } from '../../../../core/services/user.service';
import { injectSave } from '../../../../core/utils/save';
import { ShowErrorDirective } from '../../../../shared/directives/show-error.directive';
import { emailExistsValidator } from '../../../../shared/validators/email-exists.validator';
import { notBlankValidator } from '../../../../shared/validators/validators';

@Component({
  selector: 'app-comment-form',
  imports: [ReactiveFormsModule, ShowErrorDirective],
  host: { class: 'block' },
  templateUrl: './comment-form.html',
})
export class CommentForm {
  private commentService = inject(CommentService);
  save = injectSave();

  projectId = input.required<Id>();
  added = output<void>();

  private formDirective = viewChild.required(FormGroupDirective);

  form = inject(FormBuilder).nonNullable.group({
    author: ['', [Validators.required, notBlankValidator]],
    email: [
      '',
      [Validators.required, Validators.email],
      [emailExistsValidator(inject(UserService))],
    ],
    content: ['', [Validators.required, Validators.minLength(10), notBlankValidator]],
  });

  // As a signal, so the button is refreshed when the async validator answers.
  status = toSignal(this.form.statusChanges, { initialValue: this.form.status });

  onSubmit(): void {
    if (!this.form.valid) {
      return;
    }
    const request = this.commentService.addComment({
      ...this.form.getRawValue(),
      projectId: this.projectId(),
      date: new Date().toISOString(),
    });

    this.save.run(request, 'Commentaire ajouté', () => {
      // resetForm() also clears the "submitted" state of the directive.
      this.formDirective().resetForm();
      this.added.emit();
    });
  }
}
