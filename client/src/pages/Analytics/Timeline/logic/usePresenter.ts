import { useTranslation } from 'react-i18next';

import { formatDateTime } from '@/shared/utils/formatDateTime';
import { joinClassNames } from '@/shared/utils/joinClassNames';

import { NO_EVENTS } from '../constants';
import styles from '../Timeline.module.css';
import type { Props } from '../types';
import { useTimeline } from './useTimeline';
import { formatSessionMeta } from './utils/formatSessionMeta';
import { getSubjectTitle } from './utils/getSubjectTitle';
import { getTimelineContext } from './utils/getTimelineContext';
import { groupBySession } from './utils/groupBySession';

export const usePresenter = ({ subject, adminKey }: Props) => {
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage ?? i18n.language;
  const { data, isPending, isError, isPlaceholderData } = useTimeline(subject, adminKey);
  const events = data?.events ?? NO_EVENTS;

  return {
    hasSubject: subject !== null,
    placeholderText: t('analytics.timeline.placeholder'),
    title: subject ? getSubjectTitle(subject, t) : '',
    context: subject ? getTimelineContext(subject) : 'user',
    loadingLabel: t('common.loading'),
    isLoading: subject !== null && isPending,
    isError,
    errorText: t('analytics.timeline.loadError'),
    isEmpty: Boolean(data) && events.length === 0,
    emptyText: t('analytics.timeline.empty'),
    // Switching to another user keeps the previous history dimmed until the new one arrives
    sessionsClassName: joinClassNames(styles.sessions, isPlaceholderData && styles.stale),
    sessions: groupBySession(events).map((session) => ({
      key: session.sessionId,
      title: t('analytics.timeline.session', { date: formatDateTime(session.startedAt, locale) }),
      meta: formatSessionMeta(session, t),
      events: session.events,
    })),
  };
};
