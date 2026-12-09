import type { AnalyticsTimelineEvent } from '@tv-shows/shared/analytics';

import type { TimelineContext } from '../types';

export type Props = {
  event: AnalyticsTimelineEvent;
  context: TimelineContext;
};

export type EventDescription = {
  title: string;
  details: string | null;
};
