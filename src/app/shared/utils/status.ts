// Badge colour of a status, for both projects and tasks.
export type StatusVariant = 'done' | 'doing' | 'todo';

export function statusVariant(status: 'En attente' | 'En cours' | 'Terminé'): StatusVariant {
  switch (status) {
    case 'Terminé':
      return 'done';
    case 'En cours':
      return 'doing';
    default:
      return 'todo';
  }
}
