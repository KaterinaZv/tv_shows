import type { AnalyticsEventPayload } from '@tv-shows/shared/analytics';

import { analyticsEventsStore } from '../../../stores/analyticsEventsStore';
import { MAX_STORED_EVENTS } from '../constants';

// Use case: the client reports what the user did. Who it was is decided by the server (session token), not the body.
// A batch retried after a network error may repeat events: duplicates are skipped by id
export const recordEvents = (events: AnalyticsEventPayload[], userEmail: string | null) => {
  const stored = analyticsEventsStore.get();
  const knownIds = new Set(stored.map((event) => event.id));
  const newEvents = events.filter((event) => !knownIds.has(event.id)).map((event) => ({ ...event, userEmail }));

  analyticsEventsStore.set([...stored, ...newEvents].slice(-MAX_STORED_EVENTS));
};
