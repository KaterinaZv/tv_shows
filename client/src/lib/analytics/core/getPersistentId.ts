import type { IdStorage, PersistentId } from './types';

// Reads an id from storage or creates and saves a new one: the browser (localStorage) or the tab (sessionStorage)
export const getPersistentId = (
  storage: IdStorage,
  key: string,
  createId: () => string = () => crypto.randomUUID(),
): PersistentId => {
  const savedId = storage.get(key);

  if (savedId) return { id: savedId, isNew: false };

  const id = createId();

  storage.set(key, id);

  return { id, isNew: true };
};
