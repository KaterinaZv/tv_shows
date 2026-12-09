import type { AnalyticsTimelineEvent } from '@tv-shows/shared/analytics';

import type { AnalyticsSubject } from '../types';

export type Props = {
  subject: AnalyticsSubject | null;
  adminKey: string;
};

// Whose history is shown decides which events need a label: "not logged in" for a user, the guest for all guests
export type TimelineContext = 'user' | 'allAnonymous' | 'visitor';

export type TimelineSession = {
  sessionId: string;
  startedAt: number;
  endedAt: number;
  events: AnalyticsTimelineEvent[];
};
