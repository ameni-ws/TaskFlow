import { Component, computed, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../../../../core/services/project.service';
import { UserService } from '../../../../core/services/user.service';
import { Avatar } from '../../../../shared/components/avatar/avatar';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { RequestState } from '../../../../shared/components/request-state/request-state';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { groupTasksByProject } from '../../utils/user-tasks';
import { UserProjectGroup } from '../user-project-group/user-project-group';

@Component({
  selector: 'app-user-details',
  imports: [RouterLink, Avatar, StatusBadge, UserProjectGroup, EmptyState, RequestState],
  templateUrl: './user-details.html',
})
export class UserDetails {
  private userService = inject(UserService);
  private projects = inject(ProjectService).projects;

  // Route parameter, bound by withComponentInputBinding().
  id = input.required<string>();

  // Reloaded whenever the id in the URL changes.
  user = rxResource({
    params: () => Number(this.id()),
    stream: ({ params }) => this.userService.getUserById(params),
  });

  groups = computed(() => groupTasksByProject(this.projects(), Number(this.id())));
}
