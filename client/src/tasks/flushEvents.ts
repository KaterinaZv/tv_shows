import type { AnalyticsEventsRequest } from '@tv-shows/shared/analytics';

import { httpClient } from '@/api/httpClient';
import { appendToQueue } from '@/lib/analytics';
import { ANALYTICS_BATCH_SIZE, ANALYTICS_MAX_QUEUE_SIZE } from '@/shared/constants/analytics';
import { analyticsQueueStore } from '@/stores/analyticsQueueStore';

// Sends queued events. The request starts synchronously with the current session token,
// so login and logout flush first: events before the switch belong to the previous identity.
// keepalive lets the request finish after the tab is closed. On failure the batch goes back to the queue
export const flushEvents = async () => {
  const batch = analyticsQueueStore.get().slice(0, ANALYTICS_BATCH_SIZE);

  if (batch.length === 0) return;

  analyticsQueueStore.set(analyticsQueueStore.get().slice(batch.length));

  const body: AnalyticsEventsRequest = { events: batch };

  try {
    await httpClient.post<void>('/api/analytics/events', { body, keepalive: true });
  } catch {
    analyticsQueueStore.set(appendToQueue(batch, analyticsQueueStore.get(), ANALYTICS_MAX_QUEUE_SIZE));
  }
};
