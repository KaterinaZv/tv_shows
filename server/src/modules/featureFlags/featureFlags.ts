import { createFeatureFlags } from '../../lib/featureFlags';
import { featureFlagsStore } from '../../stores/featureFlagsStore';
import { FEATURE_FLAG_DEFINITIONS } from './constants';

// The app's instance of the module: our definitions, values in our store
export const featureFlags = createFeatureFlags({ definitions: FEATURE_FLAG_DEFINITIONS, storage: featureFlagsStore });
