import { Component } from '@angular/core';
import { Icon } from '../icon/icon';

// Same drawing as public/favicon.svg.
@Component({
  selector: 'app-logo',
  imports: [Icon],
  host: { class: 'inline-flex' },
  template: `
    <span class="grid size-8 -rotate-6 place-items-center rounded-lg bg-primary text-white">
      <app-icon name="zap" [size]="20" />
    </span>
  `,
})
export class Logo {}
