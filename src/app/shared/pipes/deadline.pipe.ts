import { Pipe, PipeTransform } from '@angular/core';
import { daysUntil } from '../utils/dates';

@Pipe({ name: 'deadline' })
export class DeadlinePipe implements PipeTransform {
  // `value` is a 'YYYY-MM-DD' date; the result is relative to today.
  transform(value: string | null | undefined): string {
    if (!value) {
      return 'Pas d’échéance';
    }

    const days = daysUntil(value);

    if (days === 0) {
      return 'Aujourd’hui';
    }
    if (days === 1) {
      return 'Demain';
    }
    if (days > 1) {
      return `Dans ${days} jours`;
    }
    const late = -days;
    return `En retard de ${late} jour${late > 1 ? 's' : ''}`;
  }
}
