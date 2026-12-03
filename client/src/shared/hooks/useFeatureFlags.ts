import { useQuery } from '@tanstack/react-query';

import { FEATURE_FLAGS_QUERY_KEY } from '@/shared/constants/queryKeys';
import { fetchFeatureFlags } from '@/tasks/fetchFeatureFlags';

// Flags are server data: they live in the React Query cache. They never go stale on their own —
// the stream subscription in App writes every new snapshot into the cache
export const useFeatureFlags = () =>
  useQuery({
    queryKey: FEATURE_FLAGS_QUERY_KEY,
    queryFn: ({ signal }) => fetchFeatureFlags(signal),
    staleTime: Infinity,
  }).data;
