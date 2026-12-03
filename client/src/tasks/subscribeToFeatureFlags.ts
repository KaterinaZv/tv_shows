import type { FeatureFlagsResponse } from '@tv-shows/shared/featureFlags';

import { API_BASE_URL } from '@/api/constants';
import { subscribeToFlags } from '@/lib/featureFlags';

// Live updates of feature flags for the whole app; returns a function that stops them
export const subscribeToFeatureFlags = (onFlags: (flags: FeatureFlagsResponse) => void) =>
  subscribeToFlags({ url: `${API_BASE_URL}/api/feature-flags/stream`, onFlags });
