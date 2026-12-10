import { KeyValuePipe, SlicePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectActions } from '../../../../core/services/project-actions.service';
import { Avatar } from '../../../../shared/components/avatar/avatar';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { FavoriteButton } from '../../../../shared/components/favorite-button/favorite-button';
import { Icon, IconName } from '../../../../shared/components/icon/icon';
import { Modal } from '../../../../shared/components/modal/modal';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { statusVariant } from '../../../../shared/utils/status';
import { TONE_CLASSES, Tone, toneIndex } from '../../../../shared/utils/tones';
import { User } from '../../../users/models/user.model';
import { Project } from '../../models/project.model';
import { TaskFilter, TaskPriority } from '../../models/task.model';
import { ProjectProgress } from '../project-progress/project-progress';
import { TaskList } from '../task-list/task-list';

const PROJECT_LOOKS: { icon: IconName; tone: Tone }[] = [
  { icon: 'globe', tone: 'mist' },
  { icon: 'smartphone', tone: 'blush' },
  { icon: 'database', tone: 'mint' },
  { icon: 'book-open', tone: 'sun' },
];

@Component({
  selector: 'app-project-card',
  imports: [
    RouterLink,
    Modal,
    TaskList,
    ProjectProgress,
    StatusBadge,
    FavoriteButton,
    Avatar,
    Icon,
    EmptyState,
    UpperCasePipe,
    SlicePipe,
    KeyValuePipe,
  ],
  host: { class: 'block' },
  templateUrl: './project-card.html',
})
export class ProjectCard {
  actions = inject(ProjectActions);

  project = input.required<Project>();
  users = input<User[]>([]);
  taskFilter = input<TaskFilter>('all');
  showTasks = signal(false);

  look = computed(() => PROJECT_LOOKS[toneIndex(this.project().id)]);
  iconToneClass = computed(() => TONE_CLASSES[this.look().tone]);
  readonly statusVariant = statusVariant;

  // Number of tasks per priority, displayed with the keyvalue pipe.
  priorityCounts = computed(() => {
    const counts: Record<TaskPriority, number> = { Basse: 0, Haute: 0, Moyenne: 0 };
    for (const task of this.project().tasks) {
      counts[task.priority]++;
    }
    return counts;
  });

  // Tasks matching the status filter (stats still use all the tasks).
  visibleTasks = computed(() => {
    const filter = this.taskFilter();
    const tasks = this.project().tasks;
    return filter === 'all' ? tasks : tasks.filter((task) => task.status === filter);
  });

  members = computed(() => {
    const ids = new Set(this.project().tasks.map((t) => t.assigneeId));
    return this.users().filter((user) => ids.has(user.id));
  });
}
