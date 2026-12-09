import type { AnalyticsActivity } from '@tv-shows/shared/analytics';

import type { StoredAnalyticsEvent } from '../../../stores/types';

// Counters for the list of users; events is never empty — a group exists because it has events
export const summarizeActivity = (events: StoredAnalyticsEvent[]): AnalyticsActivity => {
  const timestamps = events.map((event) => event.timestamp);

  return {
    eventsCount: events.length,
    sessionsCount: new Set(events.map((event) => event.sessionId)).size,
    firstSeenAt: Math.min(...timestamps),
    lastSeenAt: Math.max(...timestamps),
  };
};
