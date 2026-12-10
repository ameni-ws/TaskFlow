import { Component, computed, inject, signal } from '@angular/core';
import { ProjectService } from '../../../../core/services/project.service';
import { UserService } from '../../../../core/services/user.service';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { Overview } from '../../../../shared/components/overview/overview';
import { PageTitle } from '../../../../shared/components/page-title/page-title';
import { RequestState } from '../../../../shared/components/request-state/request-state';
import { SearchBox } from '../../../../shared/components/search-box/search-box';
import { UserCard } from '../user-card/user-card';

@Component({
  selector: 'app-user-list',
  imports: [PageTitle, Overview, SearchBox, UserCard, EmptyState, RequestState],
  templateUrl: './user-list.html',
})
export class UserList {
  private userService = inject(UserService);
  projectService = inject(ProjectService);

  users = this.userService.users;
  projects = this.projectService.projects;
  searchTerm = signal('');

  filteredUsers = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    return this.users().filter((user) => user.name.toLowerCase().includes(term));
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
}
