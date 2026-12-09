// Events are sent in batches: every few seconds, as soon as a batch is full, and when the page is hidden
export const ANALYTICS_FLUSH_INTERVAL_MS = 5000;

export const ANALYTICS_BATCH_SIZE = 20;

// Unsent events kept while offline; older ones are dropped
export const ANALYTICS_MAX_QUEUE_SIZE = 500;

export const ANONYMOUS_ID_STORAGE_KEY = 'analyticsAnonymousId';

export const SESSION_ID_STORAGE_KEY = 'analyticsSessionId';
