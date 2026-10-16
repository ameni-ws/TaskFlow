import { Component, computed, input, output } from '@angular/core';
import { Avatar } from '../../../../shared/components/avatar/avatar';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { Icon } from '../../../../shared/components/icon/icon';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { Project } from '../../../projects/models/project.model';
import { User } from '../../models/user.model';
import { groupTasksByProject } from '../../utils/user-tasks';
import { UserProjectGroup } from '../user-project-group/user-project-group';

@Component({
  selector: 'app-user-card',
  imports: [UserProjectGroup, EmptyState, Avatar, StatusBadge, Icon],
  templateUrl: './user-card.html',
})
export class UserCard {
  user = input.required<User>();
  projects = input<Project[]>([]);
  userSelected = output<User>();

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
