// Base URL of the json-server started with `npm run api`.
export const API_URL = 'http://localhost:3000';

// Records from db.json have numeric ids; json-server (v1) creates new ones with a random string.
export type Id = number | string;

// json-server also sends numeric ids back as strings ("1"): they become numbers again.
// Used for HTTP responses and for the ids read from the URL, so both compare with ===.
export function toId(value: Id): Id {
  const numeric = Number(value);
  return String(numeric) === String(value) ? numeric : value;
}

export function withId<T extends { id: Id }>(item: T): T {
  return { ...item, id: toId(item.id) as T['id'] };
}
