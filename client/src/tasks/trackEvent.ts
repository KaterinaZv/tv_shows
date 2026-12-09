import type { AnalyticsEvent } from '@tv-shows/shared/analytics';

import { appendToQueue, createEvent } from '@/lib/analytics';
import { ANALYTICS_BATCH_SIZE, ANALYTICS_MAX_QUEUE_SIZE } from '@/shared/constants/analytics';
import { analyticsQueueStore } from '@/stores/analyticsQueueStore';

import { flushEvents } from './flushEvents';
import { getAnalyticsIdentity } from './getAnalyticsIdentity';

// Records what the user did. The event waits in the queue and is sent in a batch (see flushEvents)
export const trackEvent = (event: AnalyticsEvent) => {
  const { anonymousId, sessionId } = getAnalyticsIdentity();
  const queue = appendToQueue(
    analyticsQueueStore.get(),
    [createEvent(event, { anonymousId, sessionId })],
    ANALYTICS_MAX_QUEUE_SIZE,
  );

  analyticsQueueStore.set(queue);

  if (queue.length >= ANALYTICS_BATCH_SIZE) void flushEvents();
};
