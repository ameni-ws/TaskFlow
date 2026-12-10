import { inject } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';
import { ConfirmService } from '../services/confirm.service';

export interface HasUnsavedChanges {
  hasUnsavedChanges(): boolean;
}

export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (component) =>
  component.hasUnsavedChanges()
    ? inject(ConfirmService).ask({
        title: 'Quitter sans enregistrer ?',
        message: 'Les modifications du formulaire seront perdues.',
        confirmLabel: 'Quitter la page',
      })
    : true;
