import { useEffect, useRef } from 'react';

import { getErrorStatus } from '@/api/utils/getErrorStatus';
import { trackEvent } from '@/tasks/trackEvent';

import type { SearchTrackingParams } from '../types';

// A search is tracked when its results arrive: then we know whether anything was found.
// Once per query — genre and page changes have their own events
export const useSearchTracking = ({ searchQuery, data, error, isPlaceholderData }: SearchTrackingParams) => {
  const lastTracked = useRef<string | null>(null);
  const resultsCount = isPlaceholderData ? null : (data?.total ?? null);

  useEffect(() => {
    // An empty field forgets the last search: typing the same query again is a new search
    if (!searchQuery) {
      lastTracked.current = null;

      return;
    }

    if (resultsCount !== null && lastTracked.current !== `done:${searchQuery}`) {
      lastTracked.current = `done:${searchQuery}`;
      trackEvent({ name: 'search_performed', params: { query: searchQuery, resultsCount } });
    }

    if (error && lastTracked.current !== `failed:${searchQuery}`) {
      lastTracked.current = `failed:${searchQuery}`;
      trackEvent({ name: 'search_failed', params: { query: searchQuery, status: getErrorStatus(error) } });
    }
  }, [searchQuery, resultsCount, error]);
};
