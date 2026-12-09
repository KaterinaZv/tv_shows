import type { AnalyticsTimelineResponse } from '@tv-shows/shared/analytics';

import { analyticsEventsStore } from '../../../stores/analyticsEventsStore';
import { sortChronologically } from '../utils/sortChronologically';

// Use case: actions done without logging in — of one browser, or of all of them when anonymousId is null
export const getAnonymousTimeline = (anonymousId: string | null): AnalyticsTimelineResponse => {
  const timeline = analyticsEventsStore
    .get()
    .filter((event) => event.userEmail === null && (anonymousId === null || event.anonymousId === anonymousId));

  return { events: sortChronologically(timeline) };
};
