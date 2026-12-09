import type { AnalyticsEventPayload } from '@tv-shows/shared/analytics';

import { MAX_BATCH_SIZE } from '../constants';
import { parseEvent } from './parseEvent';

// POST body → events. One broken event rejects the whole batch: the client sends only typed events
export const parseEventsBatch = (body: unknown): AnalyticsEventPayload[] | null => {
  if (typeof body !== 'object' || body === null) return null;

  const { events } = body as Record<string, unknown>;

  if (!Array.isArray(events) || events.length === 0 || events.length > MAX_BATCH_SIZE) return null;

  const parsed = events.map(parseEvent);

  return parsed.every((event) => event !== null) ? parsed : null;
};
