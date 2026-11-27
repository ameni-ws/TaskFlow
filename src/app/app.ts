import { Component, ChangeDetectionStrategy, computed, inject, signal } from '@angular/core';
import { ProjectService } from './core/services/project.service';
import { UserService } from './core/services/user.service';
import { ProjectList } from './features/projects/components/project-list/project-list';
import { UserList } from './features/users/components/user-list/user-list';
import { Avatar } from './shared/components/avatar/avatar';
import { Header } from './shared/components/header/header';
import { Icon } from './shared/components/icon/icon';
import { RecentProjects } from './shared/components/recent-projects/recent-projects';
import { SummaryTile } from './shared/components/summary-tile/summary-tile';
import { ToastContainer } from './shared/components/toast-container/toast-container';
import { ViewMode, ViewToggle } from './shared/components/view-toggle/view-toggle';

@Component({
  selector: 'app-root',
  imports: [
    ProjectList,
    UserList,
    ViewToggle,
    Icon,
    Avatar,
    SummaryTile,
    Header,
    RecentProjects,
    ToastContainer,
  ],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.css'
})
export class App {
  private projectService = inject(ProjectService);
  private userService = inject(UserService);

  view = signal<ViewMode>('task');
  projects = this.projectService.projects;
  users = this.userService.users;

  currentUser = computed(() => this.users().find((u) => u.role === 'Chef de projet'));

  private tasks = computed(() => this.projects().flatMap((p) => p.tasks));
  doneCount = computed(() => this.tasks().filter((t) => t.status === 'Terminé').length);
  inProgressCount = computed(() => this.tasks().filter((t) => t.status === 'En cours').length);

}
