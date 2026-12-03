export type FlagValue = string | boolean;

export type Flags = Record<string, FlagValue>;

export type FlagsSubscriptionOptions = {
  // Server-Sent Events endpoint that sends a full snapshot of flags on connect and after every change
  url: string;
  onFlags: (flags: Flags) => void;
  // The connection dropped; EventSource reconnects by itself, this is only a notification
  onError?: () => void;
  // Injected so the module works in any environment (and in tests) without relying on a global
  createEventSource?: (url: string) => EventSource;
};
