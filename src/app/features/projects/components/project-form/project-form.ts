import { Component, OnChanges, SimpleChanges, input, output, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { FormActions } from '../../../../shared/components/form-actions/form-actions';
import { ShowErrorDirective } from '../../../../shared/directives/show-error.directive';
import { NotBlank, Positive } from '../../../../shared/validators/validator.directives';
import { Project, ProjectDraft, ProjectStatus } from '../../models/project.model';

type FormModel = Omit<ProjectDraft, 'status'> & { status: ProjectStatus | '' };

const emptyProject = (): FormModel => ({
  name: '',
  description: '',
  status: '',
  startDate: '',
  budget: null,
});

// Template-driven form, for both creation and modification.
@Component({
  selector: 'app-project-form',
  imports: [FormsModule, FormActions, ShowErrorDirective, NotBlank, Positive],
  templateUrl: './project-form.html',
})
export class ProjectForm implements OnChanges {
  // Given by the parent in modification mode only.
  projectToEdit = input<Project>();
  saving = input(false);

  submitted = output<ProjectDraft>();
  cancelled = output<void>();

  private form = viewChild.required(NgForm);

  // Local copy bound with [(ngModel)]: the object received as input is never modified.
  project: FormModel = emptyProject();
  readonly statuses: ProjectStatus[] = ['En attente', 'En cours', 'Terminé'];

  ngOnChanges(changes: SimpleChanges): void {
    const received = this.projectToEdit();
    if (changes['projectToEdit'] && received) {
      const { name, description, status, startDate, budget } = received;
      this.project = { name, description, status, startDate, budget };
    }
  }

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    const draft: ProjectDraft = {
      ...this.project,
      name: this.project.name.trim(),
      description: this.project.description.trim(),
      status: this.project.status as ProjectStatus,
    };
    console.log('Projet saisi :', draft);
    this.submitted.emit(draft);
  }

  // Called by the parent once the save has succeeded: a failed save keeps what was typed.
  reset(): void {
    this.form().resetForm();
  }

  isDirty(): boolean {
    return !!this.form().dirty;
  }
}
