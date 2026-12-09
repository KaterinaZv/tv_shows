import { isForbiddenError } from '@/api/utils/isForbiddenError';

import { MAX_ANALYTICS_RETRIES } from '../../constants';

// A wrong key will not become right on its own; other failures get one more try
export const shouldRetryAnalytics = (failureCount: number, error: Error) =>
  !isForbiddenError(error) && failureCount < MAX_ANALYTICS_RETRIES;
