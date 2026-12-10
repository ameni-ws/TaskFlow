import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';

export interface ConfirmOptions {
  title: string;
  message: string;
  confirmLabel: string;
}

interface PendingConfirm extends ConfirmOptions {
  answer: (confirmed: boolean) => void;
}

// One confirmation dialog for the whole app (rendered by ConfirmDialog in the root component).
@Injectable({ providedIn: 'root' })
export class ConfirmService {
  private readonly _pending = signal<PendingConfirm | null>(null);
  readonly pending = this._pending.asReadonly();

  // Emits true or false once the user has answered, then completes.
  ask(options: ConfirmOptions): Observable<boolean> {
    return new Observable<boolean>((subscriber) => {
      this.answer(false); // a new question cancels the previous one
      this._pending.set({
        ...options,
        answer: (confirmed) => {
          subscriber.next(confirmed);
          subscriber.complete();
        },
      });
    });
  }

  answer(confirmed: boolean): void {
    const pending = this._pending();
    if (pending) {
      this._pending.set(null);
      pending.answer(confirmed);
    }
  }
}
