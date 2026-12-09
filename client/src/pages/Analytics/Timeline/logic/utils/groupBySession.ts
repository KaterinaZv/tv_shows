import type { AnalyticsTimelineEvent } from '@tv-shows/shared/analytics';

import type { TimelineSession } from '../../types';

// Events come oldest first; sessions keep the order of their first event. Sessions of different guests
// may overlap in time, so grouping is by id, not by neighbouring events
export const groupBySession = (events: AnalyticsTimelineEvent[]): TimelineSession[] => {
  const sessions = new Map<string, AnalyticsTimelineEvent[]>();

  events.forEach((event) => sessions.set(event.sessionId, [...(sessions.get(event.sessionId) ?? []), event]));

  return [...sessions].map(([sessionId, sessionEvents]) => ({
    sessionId,
    startedAt: Math.min(...sessionEvents.map((event) => event.timestamp)),
    endedAt: Math.max(...sessionEvents.map((event) => event.timestamp)),
    events: sessionEvents,
  }));
};
