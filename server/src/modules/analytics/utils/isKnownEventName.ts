import type { AnalyticsEventName } from '@tv-shows/shared/analytics';

import { KNOWN_EVENT_NAMES } from '../constants';

export const isKnownEventName = (name: unknown): name is AnalyticsEventName =>
  typeof name === 'string' && Object.hasOwn(KNOWN_EVENT_NAMES, name);
