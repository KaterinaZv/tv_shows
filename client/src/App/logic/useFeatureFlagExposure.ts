import { useEffect, useRef } from 'react';

import { useFeatureFlags } from '@/shared/hooks/useFeatureFlags';
import { trackEvent } from '@/tasks/trackEvent';

// Which card design the user actually got: once loaded and on every live change (A/B comparison of designs)
export const useFeatureFlagExposure = () => {
  const design = useFeatureFlags()?.showCardDesign;
  const lastDesign = useRef<typeof design>(undefined);

  useEffect(() => {
    if (design === undefined || design === lastDesign.current) return;

    lastDesign.current = design;
    trackEvent({ name: 'feature_flag_exposed', params: { name: 'showCardDesign', value: design } });
  }, [design]);
};
