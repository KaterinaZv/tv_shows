import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { ANALYTICS_REFRESH_INTERVAL_MS } from '../../constants';
import { getSubjectKey } from '../../logic/utils/getSubjectKey';
import type { AnalyticsSubject } from '../../types';
import { TIMELINE_QUERY_KEY } from '../constants';
import { fetchTimeline } from './tasks/fetchTimeline';

export const useTimeline = (subject: AnalyticsSubject | null, adminKey: string) =>
  useQuery({
    queryKey: [...TIMELINE_QUERY_KEY, subject ? getSubjectKey(subject) : null, adminKey],
    queryFn: ({ signal }) => fetchTimeline(subject!, adminKey, signal),
    enabled: subject !== null,
    refetchInterval: ANALYTICS_REFRESH_INTERVAL_MS,
    placeholderData: keepPreviousData,
  });
