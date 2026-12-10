import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-title',
  host: { class: 'mb-7 block' },
  template: `
    <h1 class="text-3xl font-black">{{ title() }}<span class="text-primary">.</span></h1>
    <p class="mt-1 text-sm text-muted-ink">{{ subtitle() }}</p>
  `,
})
export class PageTitle {
  title = input.required<string>();
  subtitle = input('');
}
