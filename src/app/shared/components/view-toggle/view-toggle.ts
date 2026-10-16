import { Component, model } from '@angular/core';
import { Icon } from '../icon/icon';

export type ViewMode = 'task' | 'user';

@Component({
  selector: 'app-view-toggle',
  imports: [Icon],
  templateUrl: './view-toggle.html',
})
export class ViewToggle {
  value = model<ViewMode>('task');
}
