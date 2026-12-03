import { FeatureFlagError } from './FeatureFlagError';
import type { FeatureFlagsOptions, FlagDefinition, Flags, FlagsListener, FlagValue } from './types';

// A value comes from a URL, so booleans arrive as the strings "true" / "false"
const parseValue = (name: string, definition: FlagDefinition, raw: string): FlagValue => {
  if (definition.type === 'boolean') {
    if (raw === 'true' || raw === 'false') return raw === 'true';

    throw new FeatureFlagError('invalid-value', `Flag "${name}" accepts true or false`);
  }

  if (definition.values.includes(raw)) return raw;

  throw new FeatureFlagError('invalid-value', `Flag "${name}" accepts: ${definition.values.join(', ')}`);
};

// Framework-agnostic feature flags: a registry of definitions, values in an injected storage, change notifications
export const createFeatureFlags = ({ definitions, storage }: FeatureFlagsOptions) => {
  const listeners = new Set<FlagsListener>();

  // Defaults first, then stored values of flags that still exist
  const getAll = (): Flags => {
    const stored = storage.get();

    return Object.fromEntries(
      Object.entries(definitions).map(([name, definition]) => [name, stored[name] ?? definition.defaultValue]),
    );
  };

  const set = (name: string, raw: string): Flags => {
    const definition = definitions[name];

    if (!definition) throw new FeatureFlagError('unknown-flag', `Unknown flag "${name}"`);

    storage.set({ ...storage.get(), [name]: parseValue(name, definition, raw) });

    const flags = getAll();

    listeners.forEach((listener) => listener(flags));

    return flags;
  };

  const subscribe = (listener: FlagsListener) => {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  };

  return { getAll, set, subscribe };
};

export type FeatureFlags = ReturnType<typeof createFeatureFlags>;
