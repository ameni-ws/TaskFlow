import { Component, computed, input } from '@angular/core';
import { User } from '../../../features/users/models/user.model';
import { TONE_CLASSES, toneFor } from '../../utils/tones';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-avatar',
  imports: [Icon],
  host: { class: 'inline-flex shrink-0' },
  template: `
    <span
      class="grid place-items-center rounded-full font-extrabold {{ sizeClass() }} {{ toneClass() }}"
      [title]="user()?.name ?? 'Non assignée'"
    >
      @if (user(); as u) {
        {{ initials() }}
      } @else {
        <app-icon name="users" [size]="12" />
      }
    </span>
  `,
})
export class Avatar {
  user = input<User | undefined>();
  large = input(false);

  initials = computed(() =>
    (this.user()?.name ?? '')
      .split(' ')
      .map((part) => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase(),
  );

  sizeClass = computed(() => (this.large() ? 'size-9 text-xs' : 'size-6 text-[10px]'));

  toneClass = computed(() => {
    const user = this.user();
    return user ? TONE_CLASSES[toneFor(user.id)] : 'bg-muted text-muted-ink';
  });
}
