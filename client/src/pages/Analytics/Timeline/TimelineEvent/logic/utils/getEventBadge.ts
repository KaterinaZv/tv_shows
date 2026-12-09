import type { AnalyticsTimelineEvent } from '@tv-shows/shared/analytics';
import type { TFunction } from 'i18next';

import { getShortId } from '@/shared/utils/getShortId';

import type { TimelineContext } from '../../../types';

// In a user's history — which actions were done without logging in; among all guests — whose action it is
export const getEventBadge = (event: AnalyticsTimelineEvent, context: TimelineContext, t: TFunction) => {
  if (context === 'user') return event.userEmail === null ? t('analytics.timeline.notLoggedIn') : null;
  if (context === 'allAnonymous') return t('analytics.list.visitor', { id: getShortId(event.anonymousId) });

  return null;
};
