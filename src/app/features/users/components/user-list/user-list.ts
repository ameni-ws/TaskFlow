import { Component, computed, inject, signal } from '@angular/core';
import { ProjectService } from '../../../../core/services/project.service';
import { UserService } from '../../../../core/services/user.service';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { Modal } from '../../../../shared/components/modal/modal';
import { SearchBox } from '../../../../shared/components/search-box/search-box';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { Project } from '../../../projects/models/project.model';
import { User } from '../../models/user.model';
import { groupTasksByProject } from '../../utils/user-tasks';
import { UserCard } from '../user-card/user-card';
import { UserProjectGroup } from '../user-project-group/user-project-group';

@Component({
  selector: 'app-user-list',
  imports: [SearchBox, UserCard, EmptyState, Modal, StatusBadge, UserProjectGroup],
  templateUrl: './user-list.html',
})
export class UserList {
  private userService = inject(UserService);
  private projectService = inject(ProjectService);

  users = signal<User[]>([]);
  projects = signal<Project[]>([]);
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

  constructor() {
    this.userService.getUsers().subscribe((users) => this.users.set(users));
    this.projectService.getProjects().subscribe((projects) => this.projects.set(projects));
  }

  onUserSelected(user: User): void {
    this.selectedUser.set(user);
  }

  closeDetails(): void {
    this.selectedUser.set(null);
  }
}
