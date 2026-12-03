import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import { FEATURE_FLAGS_QUERY_KEY } from '@/shared/constants/queryKeys';
import { subscribeToFeatureFlags } from '@/tasks/subscribeToFeatureFlags';

// One stream per app: every snapshot from the server replaces flags in the cache, and components re-render
export const useFeatureFlagsLiveUpdates = () => {
  const queryClient = useQueryClient();

  useEffect(
    () => subscribeToFeatureFlags((flags) => queryClient.setQueryData(FEATURE_FLAGS_QUERY_KEY, flags)),
    [queryClient],
  );
};
