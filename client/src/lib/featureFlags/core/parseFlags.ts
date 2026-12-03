import type { Flags } from './types';

const isFlagValue = (value: unknown) => typeof value === 'string' || typeof value === 'boolean';

// A snapshot comes from the network: accept only a plain object of string / boolean values
export const parseFlags = (raw: unknown): Flags | null => {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return null;

  const entries = Object.entries(raw);

  return entries.every(([, value]) => isFlagValue(value)) ? (Object.fromEntries(entries) as Flags) : null;
};
