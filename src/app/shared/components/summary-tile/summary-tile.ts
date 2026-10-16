import { Component, computed, input } from '@angular/core';
import { TONE_CLASSES, Tone } from '../../utils/tones';
import { Icon, IconName } from '../icon/icon';

@Component({
  selector: 'app-summary-tile',
  imports: [Icon],
  host: { class: 'block' },
  template: `
    <div
      class="flex items-center gap-3 rounded-lg border border-line bg-white p-4 shadow-soft sm:gap-4"
    >
      <span class="grid size-10 shrink-0 place-items-center rounded-lg {{ toneClass() }}">
        <app-icon [name]="icon()" [size]="20" />
      </span>
      <div>
        <strong class="block text-2xl leading-tight font-extrabold">{{ paddedValue() }}</strong>
        <small class="text-xs text-muted-ink">{{ label() }}</small>
      </div>
    </div>
  `,
})
export class SummaryTile {
  icon = input.required<IconName>();
  value = input.required<number>();
  label = input.required<string>();
  tone = input<Tone>('mist');

  toneClass = computed(() => TONE_CLASSES[this.tone()]);
  paddedValue = computed(() => this.value().toString().padStart(2, '0'));
}
