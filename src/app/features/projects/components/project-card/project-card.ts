import { CurrencyPipe, DatePipe, DecimalPipe, KeyValuePipe, NgStyle, PercentPipe, SlicePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, inject, input, output } from '@angular/core';
import { FavoritesService } from '../../../../core/services/favorites.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { Avatar } from '../../../../shared/components/avatar/avatar';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { Icon, IconName } from '../../../../shared/components/icon/icon';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { TONE_CLASSES, Tone } from '../../../../shared/utils/tones';
import { User } from '../../../users/models/user.model';
import { Project, ProjectStatus } from '../../models/project.model';
import {
  ProjectTaskRef,
  ProjectTaskStatusChange,
  TaskFilter,
  TaskPriority,
  TaskStatusChange,
} from '../../models/task.model';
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
    TaskList,
    StatusBadge,
    Avatar,
    Icon,
    EmptyState,
    NgStyle,
    UpperCasePipe,
    DatePipe,
    CurrencyPipe,
    PercentPipe,
    DecimalPipe,
    SlicePipe,
    KeyValuePipe,
  ],
  templateUrl: './project-card.html',
})
export class ProjectCard {
  favoritesService = inject(FavoritesService);
  private notificationService = inject(NotificationService);

  project = input.required<Project>();
  users = input<User[]>([]);
  projectSelected = output<Project>();
  taskFilter = input<TaskFilter>('all');
  taskStatusChange = output<ProjectTaskStatusChange>();
  taskDelete = output<ProjectTaskRef>();
  projectDelete = output<Project>();

  look = computed(() => PROJECT_LOOKS[(this.project().id - 1) % PROJECT_LOOKS.length]);
  iconToneClass = computed(() => TONE_CLASSES[this.look().tone]);

  doneCount = computed(() => this.project().tasks.filter((t) => t.status === 'Terminé').length);

  // 0..1 ratio; only meaningful when the project has tasks (avoids a division by zero).
  completionRate = computed(() => {
    const total = this.project().tasks.length;
    return total > 0 ? this.doneCount() / total : 0;
  });

  // Budget / number of tasks; only meaningful when the project has tasks.
  averageCost = computed(() => {
    const total = this.project().tasks.length;
    return total > 0 ? this.project().budget / total : 0;
  });

  // Number of tasks per priority, displayed with the keyvalue pipe.
  priorityCounts = computed(() => {
    const counts: Record<TaskPriority, number> = { Basse: 0, Haute: 0, Moyenne: 0 };
    for (const task of this.project().tasks) {
      counts[task.priority]++;
    }
    return counts;
  });

  // Tasks matching the status filter (stats above still use all the tasks).
  visibleTasks = computed(() => {
    const filter = this.taskFilter();
    const tasks = this.project().tasks;
    return filter === 'all' ? tasks : tasks.filter((task) => task.status === filter);
  });

  hiddenTaskCount = computed(() => Math.max(this.visibleTasks().length - 3, 0));

  get barColor(): string {
    const percent = this.completionRate() * 100;
    if (percent < 34) {
      return '#ef4444';
    }
    if (percent <= 66) {
      return '#f59e0b';
    }
    return '#22c55e';
  }

  members = computed(() => {
    const ids = new Set(this.project().tasks.map((t) => t.assigneeId));
    return this.users().filter((user) => ids.has(user.id));
  });

  toggleFavorite(): void {
    const { id, name } = this.project();
    this.favoritesService.toggle(id);
    this.notificationService.show(
      this.favoritesService.isFavorite(id)
        ? `« ${name} » ajouté aux favoris`
        : `« ${name} » retiré des favoris`,
    );
  }

  // The card only asks for the deletion: ProjectList handles it.
  deleteProject(): void {
    this.projectDelete.emit(this.project());
  }

  selectProject(): void {
    this.projectSelected.emit(this.project());
  }

  // Relay the event from TaskList to ProjectList, adding the project id.
  onTaskStatusChange(change: TaskStatusChange): void {
    this.taskStatusChange.emit({ projectId: this.project().id, ...change });
  }

  onTaskDelete(taskId: number): void {
    this.taskDelete.emit({ projectId: this.project().id, taskId });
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
