import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  host: { class: 'inline-flex' },
  template: `
    <span
      class="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-bold {{ toneClass() }}"
    >
      <i class="size-1.5 rounded-full bg-current"></i>
      {{ label() }}
    </span>
  `,
})
export class StatusBadge {
  label = input.required<string>();
  // Done / active -> green, in progress -> blue, anything else -> neutral, off -> pink.
  variant = input<'done' | 'doing' | 'todo' | 'off'>('todo');

  toneClass = computed(() => {
    switch (this.variant()) {
      case 'done':
        return 'bg-mint text-mint-ink';
      case 'doing':
        return 'bg-mist text-primary';
      case 'off':
        return 'bg-blush text-blush-ink';
      default:
        return 'bg-muted text-muted-ink';
    }
  });
}
