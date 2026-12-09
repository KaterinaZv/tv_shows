import { useQuery } from '@tanstack/react-query';

import { getErrorStatus } from '@/api/utils/getErrorStatus';

import { ANALYTICS_REFRESH_INTERVAL_MS, ANALYTICS_USERS_QUERY_KEY } from '../constants';
import { fetchAnalyticsUsers } from './tasks/fetchAnalyticsUsers';

export const useAnalyticsUsers = (adminKey: string) =>
  useQuery({
    queryKey: [...ANALYTICS_USERS_QUERY_KEY, adminKey],
    queryFn: ({ signal }) => fetchAnalyticsUsers(adminKey, signal),
    // Polling with a rejected key is pointless: wait until the admin enters another one
    refetchInterval: (query) => (getErrorStatus(query.state.error) === 403 ? false : ANALYTICS_REFRESH_INTERVAL_MS),
    // A wrong key will not become right on its own
    retry: (failureCount, error) => getErrorStatus(error) !== 403 && failureCount < 1,
  });
