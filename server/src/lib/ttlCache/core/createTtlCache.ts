import type { TtlCacheOptions } from './types';

// A cache with time to live on top of any key-value storage: get returns only fresh values
export const createTtlCache = <T>({ storage, ttlMs, now = Date.now }: TtlCacheOptions<T>) => ({
  get: (key: string): T | undefined => {
    const entry = storage.get(key);

    return entry && entry.expiresAt > now() ? entry.value : undefined;
  },
  set: (key: string, value: T) => {
    storage.set(key, { value, expiresAt: now() + ttlMs });
  },
});
