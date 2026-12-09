import { isRateLimitError } from '@/api/utils/isRateLimitError';
import { isTimeoutError } from '@/api/utils/isTimeoutError';

import { MAX_SEARCH_RETRIES } from '../../constants';

// Retrying makes no sense when the server asks to slow down or did not answer in time
export const shouldRetrySearch = (failureCount: number, error: Error) =>
  failureCount < MAX_SEARCH_RETRIES && !isRateLimitError(error) && !isTimeoutError(error);
