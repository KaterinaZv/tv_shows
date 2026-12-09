import type { AnalyticsUsersResponse } from '@tv-shows/shared/analytics';

export const ANALYTICS_QUERY_KEY = ['analytics'] as const;

export const ANALYTICS_USERS_QUERY_KEY = [...ANALYTICS_QUERY_KEY, 'users'] as const;

// The page is an admin dashboard: new events show up without a reload
export const ANALYTICS_REFRESH_INTERVAL_MS = 10_000;

export const MAX_ANALYTICS_RETRIES = 1;

// Search params of #/analytics?key=…&user=… — the open history survives a reload and can be shared
export const SEARCH_PARAMS = {
  key: 'key',
  user: 'user',
  visitor: 'visitor',
  anonymous: 'anonymous',
} as const;

export const ALL_ANONYMOUS_VALUE = 'all';

export const NO_ANONYMOUS: AnalyticsUsersResponse['anonymous'] = { eventsCount: 0, visitors: [] };

export const NO_USERS: AnalyticsUsersResponse['users'] = [];
