import { tvmaze } from '../dal/tvmaze';
import { createTtlCache } from '../lib/ttlCache';
import { TVMAZE_CACHE_TTL_MS } from '../shared/constants';
import { tvmazeCacheStore } from '../stores/tvmazeCacheStore';

const tvmazeCache = createTtlCache<unknown>({ storage: tvmazeCacheStore, ttlMs: TVMAZE_CACHE_TTL_MS });

const toCacheKey = (path: string, params: Record<string, string>) =>
  [path, ...Object.entries(params).map(([key, value]) => `${key}=${value.toLowerCase()}`)].join('|');

// Any TVmaze request: the same request within the TTL is served from the in-memory cache
export const fetchTvmaze = async <T>(path: string, params: Record<string, string> = {}): Promise<T> => {
  const key = toCacheKey(path, params);
  const cached = tvmazeCache.get(key);

  if (cached !== undefined) {
    console.info(`[cache] hit ${key}`);

    return cached as T;
  }

  console.info(`[cache] miss ${key} → TVmaze`);

  const data = await tvmaze.get<T>(path, { params });

  tvmazeCache.set(key, data);

  return data;
};
