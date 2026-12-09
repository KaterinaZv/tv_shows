import { ALL_ANONYMOUS_VALUE, SEARCH_PARAMS } from '../../constants';
import type { AnalyticsSubject } from '../../types';

// The admin key stays in the address, the selected subject replaces the previous one
export const buildSearchParams = (adminKey: string, subject: AnalyticsSubject | null) => {
  const params: Record<string, string> = adminKey ? { [SEARCH_PARAMS.key]: adminKey } : {};

  if (subject?.type === 'user') params[SEARCH_PARAMS.user] = subject.email;
  if (subject?.type === 'anonymous') {
    if (subject.anonymousId) params[SEARCH_PARAMS.visitor] = subject.anonymousId;
    else params[SEARCH_PARAMS.anonymous] = ALL_ANONYMOUS_VALUE;
  }

  return params;
};
