import { Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  template: `
    <div
      class="flex flex-col items-center gap-2 rounded-lg border-2 border-dashed border-line text-center text-muted-ink {{
        compact() ? 'p-4' : 'p-10'
      }}"
    >
      <img
        src="mascot.png"
        alt=""
        class="object-contain {{ compact() ? 'size-14' : 'size-24' }}"
      />
      <p class="text-sm">{{ message() }}</p>
    </div>
  `,
})
export class EmptyState {
  message = input('Aucun élément.');
  compact = input(false);
}
