import type { StoredAnalyticsEvent } from '../../../stores/types';

// The client clock decides the order: events of one browser are compared with each other
export const sortChronologically = (events: StoredAnalyticsEvent[]) =>
  [...events].sort((a, b) => a.timestamp - b.timestamp);
