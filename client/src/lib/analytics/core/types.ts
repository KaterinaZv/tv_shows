// Any key-value storage: localStorage, sessionStorage or a safe wrapper over them
export type IdStorage = {
  get: (key: string) => string | null;
  set: (key: string, value: string) => void;
};

export type PersistentId = {
  id: string;
  // The id has just been created: a new browser or a new tab session
  isNew: boolean;
};

export type EventEnvelope = {
  id: string;
  timestamp: number;
};

export type FlushReason = 'interval' | 'hidden';

export type AutoFlushOptions = {
  flush: (reason: FlushReason) => void;
  intervalMs: number;
  target?: Window;
};
