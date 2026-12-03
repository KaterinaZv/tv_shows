import { parseFlags } from './parseFlags';
import type { FlagsSubscriptionOptions } from './types';

const parseMessage = (data: string) => {
  try {
    return parseFlags(JSON.parse(data) as unknown);
  } catch {
    return null;
  }
};

// Live feature flags over Server-Sent Events. Returns a function that closes the connection
export const subscribeToFlags = ({
  url,
  onFlags,
  onError,
  createEventSource = (streamUrl) => new EventSource(streamUrl),
}: FlagsSubscriptionOptions) => {
  const source = createEventSource(url);

  source.onmessage = (event: MessageEvent<string>) => {
    const flags = parseMessage(event.data);

    if (flags) onFlags(flags);
  };
  source.onerror = () => onError?.();

  return () => source.close();
};
