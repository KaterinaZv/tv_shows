// A flag is either on/off or one of several named variants
export type FeatureFlagValue = string | boolean;

// GET /api/feature-flags and every message of GET /api/feature-flags/stream: a full snapshot of all flags
export type FeatureFlagsResponse = Record<string, FeatureFlagValue>;

// Flag `showCardDesign`: which design of show cards everyone sees
export type ShowCardDesign = 'classic' | 'poster';
