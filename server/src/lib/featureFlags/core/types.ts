export type FlagValue = string | boolean;

export type Flags = Record<string, FlagValue>;

export type FlagDefinition =
  | { type: 'boolean'; defaultValue: boolean; description?: string }
  | { type: 'variant'; values: readonly string[]; defaultValue: string; description?: string };

export type FlagDefinitions = Record<string, FlagDefinition>;

// Where flag values live is up to the app: the module only needs get / set
export type FlagsStorage = {
  get: () => Flags;
  set: (flags: Flags) => void;
};

export type FlagsListener = (flags: Flags) => void;

export type FeatureFlagsOptions = {
  definitions: FlagDefinitions;
  storage: FlagsStorage;
};

export type FeatureFlagErrorCode = 'unknown-flag' | 'invalid-value';
