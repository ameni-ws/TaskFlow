import { Component, computed, input, output } from '@angular/core';
import { Avatar } from '../../../../shared/components/avatar/avatar';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { Icon, IconName } from '../../../../shared/components/icon/icon';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { TONE_CLASSES, Tone } from '../../../../shared/utils/tones';
import { User } from '../../../users/models/user.model';
import { Project, ProjectStatus } from '../../models/project.model';
import { TaskList } from '../task-list/task-list';

const PROJECT_LOOKS: { icon: IconName; tone: Tone }[] = [
  { icon: 'globe', tone: 'mist' },
  { icon: 'smartphone', tone: 'blush' },
  { icon: 'database', tone: 'mint' },
  { icon: 'book-open', tone: 'sun' },
];

@Component({
  selector: 'app-project-card',
  imports: [TaskList, StatusBadge, Avatar, Icon, EmptyState],
  templateUrl: './project-card.html',
})
export class ProjectCard {
  project = input.required<Project>();
  users = input<User[]>([]);
  projectSelected = output<Project>();

  look = computed(() => PROJECT_LOOKS[(this.project().id - 1) % PROJECT_LOOKS.length]);
  iconToneClass = computed(() => TONE_CLASSES[this.look().tone]);

  doneCount = computed(() => this.project().tasks.filter((t) => t.status === 'Terminé').length);

  // One bar segment per task, filled when the task is done.
  segments = computed(() =>
    this.project().tasks.map((task) => task.status === 'Terminé'),
  );

  members = computed(() => {
    const ids = new Set(this.project().tasks.map((t) => t.assigneeId));
    return this.users().filter((user) => ids.has(user.id));
  });

  selectProject(): void {
    this.projectSelected.emit(this.project());
  }

  statusVariant(status: ProjectStatus): 'done' | 'doing' | 'todo' {
    switch (status) {
      case 'Terminé':
        return 'done';
      case 'En cours':
        return 'doing';
      default:
        return 'todo';
    }
  }
}
