import type { FeatureFlagsResponse } from '@tv-shows/shared/featureFlags';

import { httpClient } from '@/api/httpClient';

// Current values of all feature flags
export const fetchFeatureFlags = (signal?: AbortSignal) =>
  httpClient.get<FeatureFlagsResponse>('/api/feature-flags', { signal });
