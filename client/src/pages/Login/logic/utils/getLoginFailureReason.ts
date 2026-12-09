import type { LoginFailureReason } from '@tv-shows/shared/analytics';

import { getErrorStatus } from '@/api/utils/getErrorStatus';

// Why logging in failed, for analytics: the server rejected the email, broke, or was not reached at all
export const getLoginFailureReason = (error: unknown): LoginFailureReason => {
  const status = getErrorStatus(error);

  if (status === null) return 'network';

  return status < 500 ? 'rejected' : 'server';
};
