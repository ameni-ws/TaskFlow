import { Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  template: `
    <div class="rounded-lg border-2 border-dashed border-gray-300 p-8 text-center text-gray-500">
      {{ message() }}
    </div>
  `,
})
export class EmptyState {
  message = input('Aucun élément.');
}
