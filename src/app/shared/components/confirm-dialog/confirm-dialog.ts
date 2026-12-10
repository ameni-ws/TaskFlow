import { Component, ElementRef, effect, inject, viewChild } from '@angular/core';
import { ConfirmService } from '../../../core/services/confirm.service';
import { Modal } from '../modal/modal';

@Component({
  selector: 'app-confirm-dialog',
  imports: [Modal],
  template: `
    @if (confirmService.pending(); as question) {
      <app-modal [title]="question.title" (closed)="confirmService.answer(false)">
        <p class="text-sm text-muted-ink">{{ question.message }}</p>
        <div class="mt-6 flex flex-wrap justify-end gap-3">
          <button
            #cancel
            type="button"
            class="btn btn-secondary"
            (click)="confirmService.answer(false)"
          >
            Annuler
          </button>
          <button type="button" class="btn btn-danger" (click)="confirmService.answer(true)">
            {{ question.confirmLabel }}
          </button>
        </div>
      </app-modal>
    }
  `,
})
export class ConfirmDialog {
  confirmService = inject(ConfirmService);
  private cancel = viewChild<ElementRef<HTMLButtonElement>>('cancel');

  constructor() {
    // The safe choice has the focus: pressing Enter by reflex deletes nothing.
    effect(() => this.cancel()?.nativeElement.focus());
  }
}
