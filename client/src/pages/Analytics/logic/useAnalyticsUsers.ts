import { useQuery } from '@tanstack/react-query';

import { ANALYTICS_USERS_QUERY_KEY } from '../constants';
import { fetchAnalyticsUsers } from './tasks/fetchAnalyticsUsers';
import { getRefetchInterval } from './utils/getRefetchInterval';
import { shouldRetryAnalytics } from './utils/shouldRetryAnalytics';

export const useAnalyticsUsers = (adminKey: string) =>
  useQuery({
    queryKey: [...ANALYTICS_USERS_QUERY_KEY, adminKey],
    queryFn: ({ signal }) => fetchAnalyticsUsers(adminKey, signal),
    refetchInterval: (query) => getRefetchInterval(query.state.error),
    retry: shouldRetryAnalytics,
  });
