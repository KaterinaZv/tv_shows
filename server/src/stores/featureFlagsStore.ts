import type { FeatureFlagValue } from './types';

// In-memory "table" of feature flag values set at runtime; flags without a value use their default
let featureFlags: Record<string, FeatureFlagValue> = {};

export const featureFlagsStore = {
  get: () => featureFlags,
  set: (flags: Record<string, FeatureFlagValue>) => {
    featureFlags = flags;
  },
};
