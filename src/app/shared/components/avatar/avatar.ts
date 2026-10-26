import { Component, computed, input } from '@angular/core';
import { User } from '../../../features/users/models/user.model';
import { InitialsPipe } from '../../pipes/initials.pipe';
import { TONE_CLASSES, toneFor } from '../../utils/tones';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-avatar',
  imports: [Icon, InitialsPipe],
  host: { class: 'inline-flex shrink-0' },
  template: `
    <span
      class="grid place-items-center rounded-full font-extrabold {{ sizeClass() }} {{ toneClass() }}"
      [title]="user()?.name ?? 'Non assignée'"
    >
      @if (user(); as u) {
        {{ u.name | initials }}
      } @else {
        <app-icon name="users" [size]="12" />
      }
    </span>
  `,
})
export class Avatar {
  user = input<User | undefined>();
  large = input(false);

  sizeClass = computed(() => (this.large() ? 'size-9 text-xs' : 'size-6 text-[10px]'));

  toneClass = computed(() => {
    const user = this.user();
    return user ? TONE_CLASSES[toneFor(user.id)] : 'bg-muted text-muted-ink';
  });
}
