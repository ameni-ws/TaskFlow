const DAY_MS = 24 * 60 * 60 * 1000;

// Whole days from today (local midnight) to a 'YYYY-MM-DD' date: negative when in the past.
export function daysUntil(isoDate: string): number {
  const [year, month, day] = isoDate.split('-').map(Number);
  const due = new Date(year, month - 1, day);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((due.getTime() - today.getTime()) / DAY_MS);
}
