import { Component, input, output } from '@angular/core';

// The buttons at the bottom of every form, with the saving indicator.
@Component({
  selector: 'app-form-actions',
  host: { class: 'mt-5 flex flex-wrap items-center justify-end gap-3' },
  template: `
    <button type="button" class="btn btn-secondary" (click)="cancelled.emit()">Annuler</button>
    <button type="submit" class="btn btn-primary" [disabled]="disabled() || saving()">
      @if (saving()) {
        <i class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"></i>
        Enregistrement…
      } @else {
        {{ label() }}
      }
    </button>
  `,
})
export class FormActions {
  label = input('Enregistrer');
  disabled = input(false);
  saving = input(false);
  cancelled = output<void>();
}
