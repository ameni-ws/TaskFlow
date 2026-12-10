import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { todayIso } from '../utils/dates';

// A text made only of spaces is rejected (an empty value is left to `required`).
export const notBlankValidator: ValidatorFn = ({ value }) =>
  typeof value === 'string' && value.length > 0 && value.trim() === '' ? { blank: true } : null;

// Number strictly greater than 0.
export const positiveValidator: ValidatorFn = ({ value }) =>
  value === null || value === '' || value > 0 ? null : { positive: true };

// 'YYYY-MM-DD' date from today on. `unchanged` is the date a task already has: editing an old task
// must not force the user to move its due date.
export function notPastDateValidator(unchanged: () => string | undefined = () => undefined) {
  return ({ value }: AbstractControl): ValidationErrors | null =>
    !value || value >= todayIso() || value === unchanged() ? null : { pastDate: true };
}

// Group validator: a finished task must have a due date.
export const doneNeedsDueDateValidator: ValidatorFn = (group) =>
  group.get('status')?.value === 'Terminé' && !group.get('dueDate')?.value
    ? { doneWithoutDueDate: true }
    : null;
