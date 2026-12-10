import { inject, signal } from '@angular/core';
import { Observable, finalize } from 'rxjs';
import { NotificationService } from '../services/notification.service';

// Shared handling of every write request: loading flag, success message, error message.
// Call it from an injection context: `private save = injectSave();`
export function injectSave() {
  const notifications = inject(NotificationService);
  const saving = signal(false);

  return {
    saving: saving.asReadonly(),
    run<T>(request: Observable<T>, successMessage: string, onSuccess?: (result: T) => void): void {
      saving.set(true);
      request.pipe(finalize(() => saving.set(false))).subscribe({
        next: (result) => {
          notifications.show(successMessage);
          onSuccess?.(result);
        },
        error: (error: Error) => notifications.error(error.message),
      });
    },
  };
}

// RxJS error mapping: replaces the HTTP error with a message the user can read.
export function failWith(message: string) {
  return () => {
    throw new Error(`${message} Vérifiez que l’API est lancée (npm run api).`);
  };
}
