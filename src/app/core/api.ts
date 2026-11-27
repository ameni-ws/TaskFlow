// Base URL of the json-server started with `npm run api`.
export const API_URL = 'http://localhost:3000';

// json-server (v1) sends the `id` of each resource back as a string ("1"), while the app
// compares it with numbers (task.assigneeId for example): convert it back to a number.
export function withNumericId<T extends { id: number }>(item: T): T {
  return { ...item, id: Number(item.id) };
}
