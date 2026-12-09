import type { TFunction } from 'i18next';

import { isRateLimitError } from '@/api/utils/isRateLimitError';
import { isTimeoutError } from '@/api/utils/isTimeoutError';

export const getErrorText = (error: Error | null, t: TFunction) => {
  if (isRateLimitError(error)) return t('status.rateLimitText');
  if (isTimeoutError(error)) return t('status.timeoutText');

  return t('status.errorText');
};
