import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-search-box',
  imports: [FormsModule, Icon],
  template: `
    <label
      class="flex h-11 items-center gap-2 rounded-lg border border-line bg-white px-3 text-muted-ink shadow-soft focus-within:border-primary"
    >
      <app-icon name="search" [size]="16" />
      <input
        type="text"
        [placeholder]="placeholder()"
        [(ngModel)]="value"
        class="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted-ink"
      />
    </label>
  `,
})
export class SearchBox {
  value = model('');
  placeholder = model('Rechercher...');
}
