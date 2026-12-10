import { Component, ElementRef, inject, input, output } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-modal',
  imports: [Icon],
  host: { '(document:keydown.escape)': 'onEscape()' },
  template: `
    <div
      class="fixed inset-0 z-50 flex items-center justify-center bg-ink/35 p-4 backdrop-blur-sm"
      (click)="closed.emit()"
    >
      <section
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="title()"
        class="max-h-[85vh] w-full max-w-xl overflow-auto rounded-lg bg-white p-6 shadow-soft sm:p-7"
        (click)="$event.stopPropagation()"
      >
        <div class="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 class="text-xl font-extrabold">{{ title() }}</h2>
            @if (subtitle()) {
              <p class="mt-1 text-sm text-muted-ink">{{ subtitle() }}</p>
            }
          </div>
          <button
            type="button"
            aria-label="Fermer"
            (click)="closed.emit()"
            class="grid size-9 shrink-0 place-items-center rounded-md text-muted-ink transition hover:bg-primary-soft hover:text-primary"
          >
            <app-icon name="x" [size]="18" />
          </button>
        </div>
        <ng-content />
      </section>
    </div>
  `,
})
export class Modal {
  title = input.required<string>();
  subtitle = input('');
  closed = output<void>();

  private host: HTMLElement = inject(ElementRef).nativeElement;

  onEscape(): void {
    const open = document.querySelectorAll('app-modal');
    if (open[open.length - 1] === this.host) {
      this.closed.emit();
    }
  }
}
