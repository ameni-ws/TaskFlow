import { Component, inject, input, viewChild } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { toId } from '../../../../core/api';
import { HasUnsavedChanges } from '../../../../core/guards/unsaved-changes.guard';
import { ProjectService } from '../../../../core/services/project.service';
import { injectSave } from '../../../../core/utils/save';
import { RequestState } from '../../../../shared/components/request-state/request-state';
import { ProjectDraft } from '../../models/project.model';
import { ProjectForm } from '../project-form/project-form';

@Component({
  selector: 'app-project-edit',
  imports: [ProjectForm, RequestState],
  template: `
    <app-request-state
      [loading]="project.isLoading()"
      [error]="project.error() ? 'Impossible de charger ce projet.' : null"
      (retry)="project.reload()"
    />
    @if (project.hasValue()) {
      <app-project-form
        [projectToEdit]="project.value()"
        [saving]="save.saving()"
        (submitted)="update($event)"
        (cancelled)="backToDetails()"
      />
    }
  `,
})
export class ProjectEdit implements HasUnsavedChanges {
  private router = inject(Router);
  private projectService = inject(ProjectService);
  save = injectSave();
  private form = viewChild(ProjectForm);

  // Route parameter, bound by withComponentInputBinding().
  id = input.required<string>();

  // Reloaded whenever the id in the URL changes.
  project = rxResource({
    params: () => toId(this.id()),
    stream: ({ params }) => this.projectService.getProjectById(params),
  });

  update(draft: ProjectDraft): void {
    const changes = { ...draft, budget: draft.budget! };
    const request = this.projectService.updateProject(toId(this.id()), changes);

    this.save.run(request, `Projet « ${draft.name} » modifié`, () => {
      this.form()?.reset();
      this.backToDetails();
    });
  }

  backToDetails(): void {
    this.router.navigate(['/projects', this.id()]);
  }

  hasUnsavedChanges(): boolean {
    return this.form()?.isDirty() ?? false;
  }
}
