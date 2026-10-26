import { Component, computed, input, output } from '@angular/core';
import { User } from '../../../users/models/user.model';
import { Task, TaskStatus, TaskStatusChange } from '../../models/task.model';
import { TaskItem } from '../task-item/task-item';

@Component({
  selector: 'app-task-list',
  imports: [TaskItem],
  templateUrl: './task-list.html',
})
export class TaskList {
  tasks = input.required<Task[]>();
  users = input<User[]>([]);
  showAssignee = input(true);
  canChangeStatus = input(false);

  taskStatusChange = output<TaskStatusChange>();
  taskDelete = output<number>();

  private usersById = computed(() => new Map(this.users().map((u) => [u.id, u])));

  assignee(task: Task): User | undefined {
    return task.assigneeId === undefined ? undefined : this.usersById().get(task.assigneeId);
  }

  // The item only knows the new status: add the task id before passing it up.
  onStatusChange(taskId: number, status: TaskStatus): void {
    this.taskStatusChange.emit({ taskId, status });
  }
}
