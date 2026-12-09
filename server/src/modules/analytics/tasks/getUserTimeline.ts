import type { AnalyticsTimelineResponse } from '@tv-shows/shared/analytics';

import { analyticsEventsStore } from '../../../stores/analyticsEventsStore';
import { sortChronologically } from '../utils/sortChronologically';

// Use case: everything one user did. Includes anonymous actions of the browsers they logged in from —
// what they searched before logging in is often the most interesting part
export const getUserTimeline = (email: string): AnalyticsTimelineResponse => {
  const events = analyticsEventsStore.get();
  const browsers = new Set(events.filter((event) => event.userEmail === email).map((event) => event.anonymousId));
  const timeline = events.filter(
    (event) => event.userEmail === email || (event.userEmail === null && browsers.has(event.anonymousId)),
  );

  return { events: sortChronologically(timeline) };
};
