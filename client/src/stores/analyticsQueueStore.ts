import type { AnalyticsEventPayload } from '@tv-shows/shared/analytics';

import { createStore } from './createStore';

// Events that have not reached the server yet. Written only by the trackEvent and flushEvents tasks
export const analyticsQueueStore = createStore<AnalyticsEventPayload[]>([]);
