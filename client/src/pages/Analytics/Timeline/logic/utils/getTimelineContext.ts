import type { AnalyticsSubject } from '../../../types';
import type { TimelineContext } from '../../types';

export const getTimelineContext = (subject: AnalyticsSubject): TimelineContext => {
  if (subject.type === 'user') return 'user';

  return subject.anonymousId ? 'visitor' : 'allAnonymous';
};
