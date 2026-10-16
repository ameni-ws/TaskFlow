import { Component, computed, input } from '@angular/core';
import { Avatar } from '../../../../shared/components/avatar/avatar';
import { Icon } from '../../../../shared/components/icon/icon';
import { User } from '../../../users/models/user.model';
import { Task, TaskPriority, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  imports: [Avatar, Icon],
  templateUrl: './task-list.html',
})
export class TaskList {
  tasks = input.required<Task[]>();
  users = input<User[]>([]);
  showAssignee = input(true);

  private usersById = computed(() => new Map(this.users().map((u) => [u.id, u])));

  assignee(task: Task): User | undefined {
    return task.assigneeId === undefined ? undefined : this.usersById().get(task.assigneeId);
  }

  assigneeName(task: Task): string {
    return this.assignee(task)?.name ?? 'Non assignée';
  }

  dotClass(status: TaskStatus): string {
    switch (status) {
      case 'Terminé':
        return 'border-mint-ink bg-mint text-mint-ink';
      case 'En cours':
        return 'border-primary text-primary';
      default:
        return 'border-line text-muted-ink';
    }
  }

  priorityClass(priority: TaskPriority): string {
    switch (priority) {
      case 'Haute':
        return 'text-blush-ink';
      case 'Moyenne':
        return 'text-sun-ink';
      default:
        return 'text-muted-ink';
    }
  }
}
