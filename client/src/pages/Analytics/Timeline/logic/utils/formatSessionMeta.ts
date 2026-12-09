import type { TFunction } from 'i18next';

import { MS_IN_MINUTE } from '../../constants';
import type { TimelineSession } from '../../types';

// "12 events · 5 min"
export const formatSessionMeta = ({ startedAt, endedAt, events }: TimelineSession, t: TFunction) => {
  const minutes = Math.round((endedAt - startedAt) / MS_IN_MINUTE);
  const duration =
    minutes > 0 ? t('analytics.timeline.minutes', { count: minutes }) : t('analytics.timeline.underMinute');

  return `${t('analytics.list.events', { count: events.length })} · ${duration}`;
};
