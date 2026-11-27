import { Component, computed, inject, signal } from '@angular/core';
import { ProjectService } from '../../../../core/services/project.service';
import { UserService } from '../../../../core/services/user.service';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { Modal } from '../../../../shared/components/modal/modal';
import { RequestState } from '../../../../shared/components/request-state/request-state';
import { SearchBox } from '../../../../shared/components/search-box/search-box';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { User } from '../../models/user.model';
import { groupTasksByProject } from '../../utils/user-tasks';
import { UserCard } from '../user-card/user-card';
import { UserProjectGroup } from '../user-project-group/user-project-group';

@Component({
  selector: 'app-user-list',
  imports: [SearchBox, UserCard, EmptyState, Modal, StatusBadge, UserProjectGroup, RequestState],
  templateUrl: './user-list.html',
})
export class UserList {
  private userService = inject(UserService);
  projectService = inject(ProjectService);

  users = this.userService.users;
  projects = this.projectService.projects;
  searchTerm = signal('');
  selectedUser = signal<User | null>(null);

  filteredUsers = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    return this.users().filter((user) => user.name.toLowerCase().includes(term));
  });

  selectedGroups = computed(() => {
    const user = this.selectedUser();
    return user ? groupTasksByProject(this.projects(), user.id) : [];
  });

  // This view needs both requests: users and projects.
  loading = computed(() => this.userService.loading() || this.projectService.loading());
  error = computed(() => this.userService.error() ?? this.projectService.error());

  // Only the requests that failed are sent again.
  retry(): void {
    if (this.userService.error()) {
      this.userService.loadUsers();
    }
    if (this.projectService.error()) {
      this.projectService.loadProjects();
    }
  }

  onUserSelected(user: User): void {
    this.selectedUser.set(user);
  }

  closeDetails(): void {
    this.selectedUser.set(null);
  }
}
