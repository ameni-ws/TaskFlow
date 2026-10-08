import { Component, input } from '@angular/core';
import { Task, TaskPriority, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.html',
})
export class TaskList {
  tasks = input.required<Task[]>();

  borderClass(status: TaskStatus): string {
    switch (status) {
      case 'Terminé':
        return 'border-green-500 bg-green-50';
      case 'En cours':
        return 'border-blue-500 bg-blue-50';
      default:
        return 'border-gray-400 bg-gray-50';
    }
  }

  priorityClass(priority: TaskPriority): string {
    switch (priority) {
      case 'Haute':
        return 'text-red-600';
      case 'Moyenne':
        return 'text-orange-500';
      default:
        return 'text-gray-500';
    }
  }
}
