export type TtlCacheEntry<T> = {
  value: T;
  // Unix time in ms after which the entry is stale
  expiresAt: number;
};

// Where entries live is up to the app: the module only needs get / set by key
export type TtlCacheStorage<T> = {
  get: (key: string) => TtlCacheEntry<T> | undefined;
  set: (key: string, entry: TtlCacheEntry<T>) => void;
};

export type TtlCacheOptions<T> = {
  storage: TtlCacheStorage<T>;
  ttlMs: number;
  // Injected clock: tests can move time without waiting
  now?: () => number;
};
