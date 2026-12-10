import { AsyncValidatorFn } from '@angular/forms';
import { catchError, map, of, switchMap, timer } from 'rxjs';
import { UserService } from '../../core/services/user.service';

// Async validator: an email that already belongs to a registered user is refused.
// The timer waits for a pause in typing; Angular cancels the previous check on each keystroke.
export function emailExistsValidator(userService: UserService): AsyncValidatorFn {
  return ({ value }) =>
    timer(400).pipe(
      switchMap(() => userService.getUsers()),
      map((users) =>
        users.some((user) => user.email.toLowerCase() === String(value).trim().toLowerCase())
          ? { emailExists: true }
          : null,
      ),
      // If the API cannot be reached, the form is not blocked: saving will report the error.
      catchError(() => of(null)),
    );
}
