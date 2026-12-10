import { DatePipe } from '@angular/common';
import { Component, computed, effect, inject, input, untracked } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommentService } from '../../../../core/services/comment.service';
import { ProjectActions } from '../../../../core/services/project-actions.service';
import { ProjectService } from '../../../../core/services/project.service';
import { RecentProjectsService } from '../../../../core/services/recent-projects.service';
import { UserService } from '../../../../core/services/user.service';
import { FavoriteButton } from '../../../../shared/components/favorite-button/favorite-button';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { statusVariant } from '../../../../shared/utils/status';
import { Project } from '../../models/project.model';
import { CommentForm } from '../comment-form/comment-form';
import { ProjectProgress } from '../project-progress/project-progress';
import { TaskList } from '../task-list/task-list';

@Component({
  selector: 'app-project-details',
  imports: [
    RouterLink,
    RouterOutlet,
    DatePipe,
    TaskList,
    ProjectProgress,
    StatusBadge,
    FavoriteButton,
    CommentForm,
  ],
  templateUrl: './project-details.html',
})
export class ProjectDetails {
  private router = inject(Router);
  private projectService = inject(ProjectService);
  private commentService = inject(CommentService);
  actions = inject(ProjectActions);
  users = inject(UserService).users;

  // Loaded by projectResolver before the page is displayed.
  project = input.required<Project>();

  // The shared signal has the latest version (after a status change or a deletion).
  current = computed(
    () => this.projectService.projects().find((p) => p.id === this.project().id) ?? this.project(),
  );

  readonly statusVariant = statusVariant;

  private projectId = computed(() => this.project().id);

  comments = rxResource({
    params: () => this.projectId(),
    stream: ({ params }) => this.commentService.getComments(params),
  });

  constructor() {
    const recentProjects = inject(RecentProjectsService);
    effect(() => {
      const id = this.projectId();
      untracked(() => recentProjects.add(id));
    });
  }

  deleteProject(): void {
    this.actions.deleteProject(this.current(), () => this.router.navigate(['/projects']));
  }
}
