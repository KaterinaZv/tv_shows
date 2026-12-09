import type { AnalyticsTimelineResponse } from '@tv-shows/shared/analytics';

import { httpClient } from '@/api/httpClient';
import { buildAdminHeaders } from '@/shared/utils/buildAdminHeaders';

import type { AnalyticsSubject } from '../../../types';

const getTimelinePath = (subject: AnalyticsSubject) => {
  if (subject.type === 'user') return `/api/analytics/users/${encodeURIComponent(subject.email)}/events`;

  return subject.anonymousId
    ? `/api/analytics/anonymous/${encodeURIComponent(subject.anonymousId)}/events`
    : '/api/analytics/anonymous/events';
};

// History of one user, one anonymous browser or all anonymous actions — oldest first
export const fetchTimeline = (subject: AnalyticsSubject, adminKey: string, signal?: AbortSignal) =>
  httpClient.get<AnalyticsTimelineResponse>(getTimelinePath(subject), { headers: buildAdminHeaders(adminKey), signal });
