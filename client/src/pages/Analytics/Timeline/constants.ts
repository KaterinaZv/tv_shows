import type { AnalyticsTimelineEvent } from '@tv-shows/shared/analytics';

import { ANALYTICS_QUERY_KEY } from '../constants';

export const TIMELINE_QUERY_KEY = [...ANALYTICS_QUERY_KEY, 'timeline'] as const;

export const NO_EVENTS: AnalyticsTimelineEvent[] = [];

export const MS_IN_MINUTE = 60_000;
