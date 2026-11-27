import { Injectable, signal } from '@angular/core';

export interface AppNotification {
  id: number;
  message: string;
}

const DURATION_MS = 3000;

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly _notifications = signal<AppNotification[]>([]);
  readonly notifications = this._notifications.asReadonly();

  private nextId = 1;

  show(message: string): void {
    const id = this.nextId++;
    this._notifications.update((list) => [...list, { id, message }]);
    setTimeout(() => this.dismiss(id), DURATION_MS);
  }

  dismiss(id: number): void {
    this._notifications.update((list) => list.filter((notification) => notification.id !== id));
  }
}
