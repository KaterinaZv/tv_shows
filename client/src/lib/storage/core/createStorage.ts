import type { StorageBackend, StorageOptions } from './types';

// Safe key-value storage: browser storage can throw (private mode, blocked cookies, full quota, sandboxed iframe).
// Every value is also kept in memory, so the app keeps working until the tab is closed
export const createStorage = ({ getBackend = () => globalThis.localStorage }: StorageOptions = {}) => {
  const memory = new Map<string, string>();

  const tryBackend = <T>(action: (backend: StorageBackend) => T): T | undefined => {
    try {
      return action(getBackend());
    } catch {
      return undefined;
    }
  };

  return {
    get: (key: string): string | null => tryBackend((backend) => backend.getItem(key)) ?? memory.get(key) ?? null,
    set: (key: string, value: string) => {
      memory.set(key, value);
      tryBackend((backend) => backend.setItem(key, value));
    },
    remove: (key: string) => {
      memory.delete(key);
      tryBackend((backend) => backend.removeItem(key));
    },
  };
};
