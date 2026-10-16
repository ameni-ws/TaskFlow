import { Component, ChangeDetectionStrategy, computed, inject, signal } from '@angular/core';
import { ProjectService } from './core/services/project.service';
import { UserService } from './core/services/user.service';
import { ProjectList } from './features/projects/components/project-list/project-list';
import { Project } from './features/projects/models/project.model';
import { UserList } from './features/users/components/user-list/user-list';
import { User } from './features/users/models/user.model';
import { Avatar } from './shared/components/avatar/avatar';
import { Icon } from './shared/components/icon/icon';
import { SummaryTile } from './shared/components/summary-tile/summary-tile';
import { ViewMode, ViewToggle } from './shared/components/view-toggle/view-toggle';

@Component({
  selector: 'app-root',
  imports: [ProjectList, UserList, ViewToggle, Icon, Avatar, SummaryTile],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.css'
})
export class App {
  private projectService = inject(ProjectService);
  private userService = inject(UserService);

  view = signal<ViewMode>('task');
  projects = signal<Project[]>([]);
  users = signal<User[]>([]);

  today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  currentUser = computed(() => this.users().find((u) => u.role === 'Chef de projet'));

  private tasks = computed(() => this.projects().flatMap((p) => p.tasks));
  doneCount = computed(() => this.tasks().filter((t) => t.status === 'Terminé').length);
  inProgressCount = computed(() => this.tasks().filter((t) => t.status === 'En cours').length);

  constructor() {
    this.projectService.getProjects().subscribe((projects) => this.projects.set(projects));
    this.userService.getUsers().subscribe((users) => this.users.set(users));
  }
}
