import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { getRefetchInterval } from '../../logic/utils/getRefetchInterval';
import { getSubjectKey } from '../../logic/utils/getSubjectKey';
import { shouldRetryAnalytics } from '../../logic/utils/shouldRetryAnalytics';
import type { AnalyticsSubject } from '../../types';
import { TIMELINE_QUERY_KEY } from '../constants';
import { fetchTimeline } from './tasks/fetchTimeline';

export const useTimeline = (subject: AnalyticsSubject | null, adminKey: string) =>
  useQuery({
    queryKey: [...TIMELINE_QUERY_KEY, subject ? getSubjectKey(subject) : null, adminKey],
    queryFn: ({ signal }) => fetchTimeline(subject!, adminKey, signal),
    enabled: subject !== null,
    refetchInterval: (query) => getRefetchInterval(query.state.error),
    retry: shouldRetryAnalytics,
    placeholderData: keepPreviousData,
  });
