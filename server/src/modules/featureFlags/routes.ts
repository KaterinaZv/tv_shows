import { createFeatureFlagsRouter } from '../../lib/featureFlags';
import { env } from '../../shared/env';
import { featureFlags } from './featureFlags';

// GET /api/feature-flags, GET /api/feature-flags/set?name=&value=&key=, GET /api/feature-flags/stream (SSE)
export const featureFlagsRoutes = createFeatureFlagsRouter(featureFlags, { adminKey: env.featureFlagsKey });
