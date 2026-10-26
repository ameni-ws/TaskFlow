import { LowerCasePipe, NgClass, NgStyle, TitleCasePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { Icon } from '../../../../shared/components/icon/icon';
import { InitialsPipe } from '../../../../shared/pipes/initials.pipe';
import { Project } from '../../../projects/models/project.model';
import { User, UserRole } from '../../models/user.model';
import { groupTasksByProject } from '../../utils/user-tasks';
import { UserProjectGroup } from '../user-project-group/user-project-group';

@Component({
  selector: 'app-user-card',
  imports: [
    UserProjectGroup,
    EmptyState,
    Icon,
    NgClass,
    NgStyle,
    TitleCasePipe,
    LowerCasePipe,
    InitialsPipe,
  ],
  templateUrl: './user-card.html',
})
export class UserCard {
  user = input.required<User>();
  projects = input<Project[]>([]);
  userSelected = output<User>();

  // One colour per role, used for the initials badge (ngStyle).
  private roleColors: Record<UserRole, string> = {
    Développeur: '#3b82f6',
    Designer: '#ec4899',
    'Chef de projet': '#f59e0b',
    Testeur: '#10b981',
  };

  roleColor = computed(() => this.roleColors[this.user().role]);

  groups = computed(() => groupTasksByProject(this.projects(), this.user().id));

  private allTasks = computed(() => this.groups().flatMap((group) => group.tasks));

  totalCount = computed(() => this.allTasks().length);
  todoCount = computed(() => this.allTasks().filter((t) => t.status === 'En attente').length);
  inProgressCount = computed(() => this.allTasks().filter((t) => t.status === 'En cours').length);
  doneCount = computed(() => this.allTasks().filter((t) => t.status === 'Terminé').length);

  selectUser(): void {
    this.userSelected.emit(this.user());
  }
}
