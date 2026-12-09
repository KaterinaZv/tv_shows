import type { AnalyticsActivity } from '@tv-shows/shared/analytics';
import type { TFunction } from 'i18next';

import { formatDateTime } from '@/shared/utils/formatDateTime';

// "12 events · 3 sessions · 9 Dec, 14:02"
export const formatActivity = (activity: AnalyticsActivity, t: TFunction, locale: string) =>
  [
    t('analytics.list.events', { count: activity.eventsCount }),
    t('analytics.list.sessions', { count: activity.sessionsCount }),
    formatDateTime(activity.lastSeenAt, locale),
  ].join(' · ');
