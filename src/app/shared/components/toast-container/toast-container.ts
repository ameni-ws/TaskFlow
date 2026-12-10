import { Component, inject } from '@angular/core';
import { NotificationService } from '../../../core/services/notification.service';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-toast-container',
  imports: [Icon],
  template: `
    <div aria-live="polite" class="fixed right-4 bottom-4 z-[70] flex flex-col gap-2">
      @for (notification of notificationService.notifications(); track notification.id) {
        <div
          class="flex items-center gap-3 rounded-lg border bg-white px-4 py-3 text-sm shadow-lg {{
            notification.kind === 'error' ? 'border-red-200 text-red-600' : 'border-line'
          }}"
        >
          <span aria-hidden="true">{{ notification.kind === 'error' ? '⚠' : '✓' }}</span>
          <span>{{ notification.message }}</span>
          <button
            type="button"
            aria-label="Fermer la notification"
            (click)="notificationService.dismiss(notification.id)"
            class="text-muted-ink hover:text-primary"
          >
            <app-icon name="x" [size]="14" />
          </button>
        </div>
      }
    </div>
  `,
})
export class ToastContainer {
  notificationService = inject(NotificationService);
}
