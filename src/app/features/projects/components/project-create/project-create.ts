import { Component, inject, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { HasUnsavedChanges } from '../../../../core/guards/unsaved-changes.guard';
import { ProjectService } from '../../../../core/services/project.service';
import { injectSave } from '../../../../core/utils/save';
import { ProjectDraft } from '../../models/project.model';
import { ProjectForm } from '../project-form/project-form';

@Component({
  selector: 'app-project-create',
  imports: [ProjectForm],
  template: `
    <app-project-form
      [saving]="save.saving()"
      (submitted)="create($event)"
      (cancelled)="router.navigate(['/projects'])"
    />
  `,
})
export class ProjectCreate implements HasUnsavedChanges {
  router = inject(Router);
  private projectService = inject(ProjectService);
  save = injectSave();
  private form = viewChild.required(ProjectForm);

  create(draft: ProjectDraft): void {
    const request = this.projectService.addProject({ ...draft, budget: draft.budget!, tasks: [] });

    this.save.run(request, `Projet « ${draft.name} » ajouté`, (project) => {
      this.form().reset();
      this.router.navigate(['/projects', project.id]);
    });
  }

  hasUnsavedChanges(): boolean {
    return this.form().isDirty();
  }
}
