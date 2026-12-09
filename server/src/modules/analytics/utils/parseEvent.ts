import type { AnalyticsEventPayload } from '@tv-shows/shared/analytics';

import { isKnownEventName } from './isKnownEventName';
import { isValidId } from './isValidId';

// Checks the envelope of one event; params are kept as sent — they are only displayed, never executed
export const parseEvent = (value: unknown): AnalyticsEventPayload | null => {
  if (typeof value !== 'object' || value === null) return null;

  const { id, name, params, timestamp, anonymousId, sessionId } = value as Record<string, unknown>;
  const isValid =
    isValidId(id) &&
    isKnownEventName(name) &&
    typeof params === 'object' &&
    params !== null &&
    typeof timestamp === 'number' &&
    Number.isFinite(timestamp) &&
    isValidId(anonymousId) &&
    isValidId(sessionId);

  return isValid ? ({ id, name, params, timestamp, anonymousId, sessionId } as AnalyticsEventPayload) : null;
};
