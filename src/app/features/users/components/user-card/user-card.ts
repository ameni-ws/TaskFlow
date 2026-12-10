import { LowerCasePipe, NgClass, NgStyle, TitleCasePipe } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { Icon } from '../../../../shared/components/icon/icon';
import { Modal } from '../../../../shared/components/modal/modal';
import { InitialsPipe } from '../../../../shared/pipes/initials.pipe';
import { Project } from '../../../projects/models/project.model';
import { User, UserRole } from '../../models/user.model';
import { groupTasksByProject } from '../../utils/user-tasks';
import { UserProjectGroup } from '../user-project-group/user-project-group';

@Component({
  selector: 'app-user-card',
  imports: [
    RouterLink,
    Modal,
    UserProjectGroup,
    EmptyState,
    Icon,
    NgClass,
    NgStyle,
    TitleCasePipe,
    LowerCasePipe,
    InitialsPipe,
  ],
  host: { class: 'block' },
  templateUrl: './user-card.html',
})
export class UserCard {
  user = input.required<User>();
  projects = input<Project[]>([]);
  showTasks = signal(false);

  // One colour per role, used for the initials badge (ngStyle).
  private roleColors: Record<UserRole, string> = {
    Développeur: '#3b82f6',
    Designer: '#ec4899',
    'Chef de projet': '#f59e0b',
    Testeur: '#10b981',
  };

  roleColor = computed(() => this.roleColors[this.user().role]);

  groups = computed(() => groupTasksByProject(this.projects(), this.user().id));

  // The first two tasks, still grouped by project.
  previewGroups = computed(() => {
    let room = 2;
    return this.groups().flatMap((group) => {
      const tasks = group.tasks.slice(0, room);
      room -= tasks.length;
      return tasks.length ? [{ ...group, tasks, total: group.tasks.length }] : [];
    });
  });

  private allTasks = computed(() => this.groups().flatMap((group) => group.tasks));

  totalCount = computed(() => this.allTasks().length);
  todoCount = computed(() => this.allTasks().filter((t) => t.status === 'En attente').length);
  inProgressCount = computed(() => this.allTasks().filter((t) => t.status === 'En cours').length);
  doneCount = computed(() => this.allTasks().filter((t) => t.status === 'Terminé').length);
}
