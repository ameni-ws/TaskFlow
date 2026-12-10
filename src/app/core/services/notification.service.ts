import { Injectable, signal } from '@angular/core';

export type NotificationKind = 'success' | 'error';

export interface AppNotification {
  id: number;
  message: string;
  kind: NotificationKind;
}

const DURATION_MS = 3000;

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly _notifications = signal<AppNotification[]>([]);
  readonly notifications = this._notifications.asReadonly();

  private nextId = 1;

  show(message: string, kind: NotificationKind = 'success'): void {
    const id = this.nextId++;
    this._notifications.update((list) => [...list, { id, message, kind }]);
    // Errors stay a bit longer: there is more to read.
    setTimeout(() => this.dismiss(id), kind === 'error' ? DURATION_MS * 2 : DURATION_MS);
  }

  error(message: string): void {
    this.show(message, 'error');
  }

  dismiss(id: number): void {
    this._notifications.update((list) => list.filter((notification) => notification.id !== id));
  }
}
