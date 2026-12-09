import type { StoredAnalyticsEvent } from './types';

// In-memory "table" of analytics events in the order they arrived. Lives as long as the process
let events: StoredAnalyticsEvent[] = [];

export const analyticsEventsStore = {
  get: (): StoredAnalyticsEvent[] => events,
  set: (nextEvents: StoredAnalyticsEvent[]) => {
    events = nextEvents;
  },
};
