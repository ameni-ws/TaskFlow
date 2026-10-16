import { Component, input } from '@angular/core';
import { Icon } from '../../../../shared/components/icon/icon';
import { TaskList } from '../../../projects/components/task-list/task-list';
import { Task } from '../../../projects/models/task.model';

@Component({
  selector: 'app-user-project-group',
  imports: [TaskList, Icon],
  templateUrl: './user-project-group.html',
})
export class UserProjectGroup {
  projectName = input.required<string>();
  tasks = input.required<Task[]>();
}
