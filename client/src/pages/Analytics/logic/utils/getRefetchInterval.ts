import { isForbiddenError } from '@/api/utils/isForbiddenError';

import { ANALYTICS_REFRESH_INTERVAL_MS } from '../../constants';

// The dashboard refreshes itself, but polling with a rejected key is pointless: wait for another key
export const getRefetchInterval = (error: Error | null) =>
  isForbiddenError(error) ? false : ANALYTICS_REFRESH_INTERVAL_MS;
