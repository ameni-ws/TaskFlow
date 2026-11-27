import { Component, input, output } from '@angular/core';

// Loading and error messages of an HTTP request, with a button to try again.
@Component({
  selector: 'app-request-state',
  host: { class: 'block' },
  template: `
    @if (loading()) {
      <p role="status" class="mb-4 flex items-center gap-2 text-sm text-muted-ink">
        <i class="size-4 animate-spin rounded-full border-2 border-line border-t-primary"></i>
        Chargement...
      </p>
    }
    @if (error(); as message) {
      <div
        role="alert"
        class="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600"
      >
        <span>{{ message }}</span>
        <button
          type="button"
          (click)="retry.emit()"
          class="rounded-md border border-red-200 px-3 py-1.5 text-xs font-bold"
        >
          Réessayer
        </button>
      </div>
    }
  `,
})
export class RequestState {
  loading = input(false);
  error = input<string | null>(null);
  retry = output<void>();
}
