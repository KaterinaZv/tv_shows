import type { AnalyticsEventPayload } from '@tv-shows/shared/analytics';
import type { ShowData } from '@tv-shows/shared/shows';

export type CacheEntry = {
  // Raw TVmaze response; the task that reads it knows its shape
  value: unknown;
  // Unix time in ms after which the entry is stale
  expiresAt: number;
};

export type FeatureFlagValue = string | boolean;

export type FavoriteEntry = {
  show: ShowData;
  addedAt: number;
};

// Favorites of one user, keyed by show id
export type UserFavorites = Record<number, FavoriteEntry>;

// An event with the user the server identified by the session token: null for a guest
export type StoredAnalyticsEvent = AnalyticsEventPayload & {
  userEmail: string | null;
};
