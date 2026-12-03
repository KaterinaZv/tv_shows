// Public API of the feature flags module (ARCHITECTURE.md, rule 16)
export { createFeatureFlagsRouter } from './adapters/express/createFeatureFlagsRouter';
export type { FeatureFlagsRouterOptions } from './adapters/express/types';
export type { FeatureFlags } from './core/createFeatureFlags';
export { createFeatureFlags } from './core/createFeatureFlags';
export { FeatureFlagError } from './core/FeatureFlagError';
export type { FlagDefinitions, Flags, FlagsStorage, FlagValue } from './core/types';
