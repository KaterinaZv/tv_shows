import { ALL_ANONYMOUS_VALUE, SEARCH_PARAMS } from '../../constants';
import type { AnalyticsSubject } from '../../types';

// #/analytics?user=a@b.c | ?visitor=<anonymousId> | ?anonymous=all → whose history to show
export const parseSubject = (searchParams: URLSearchParams): AnalyticsSubject | null => {
  const email = searchParams.get(SEARCH_PARAMS.user);
  const anonymousId = searchParams.get(SEARCH_PARAMS.visitor);

  if (email) return { type: 'user', email };
  if (anonymousId) return { type: 'anonymous', anonymousId };
  if (searchParams.get(SEARCH_PARAMS.anonymous) === ALL_ANONYMOUS_VALUE)
    return { type: 'anonymous', anonymousId: null };

  return null;
};
