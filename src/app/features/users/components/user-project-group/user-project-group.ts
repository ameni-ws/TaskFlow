import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Id } from '../../../../core/api';
import { Icon } from '../../../../shared/components/icon/icon';
import { TaskList } from '../../../projects/components/task-list/task-list';
import { Task } from '../../../projects/models/task.model';

@Component({
  selector: 'app-user-project-group',
  imports: [RouterLink, TaskList, Icon],
  templateUrl: './user-project-group.html',
})
export class UserProjectGroup {
  projectId = input.required<Id>();
  projectName = input.required<string>();
  tasks = input.required<Task[]>();
  compact = input(false);
  // Number shown next to the name, when only some of the tasks are listed.
  total = input<number>();
}
