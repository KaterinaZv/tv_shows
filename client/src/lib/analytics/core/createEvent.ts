import type { EventEnvelope } from './types';

// Stamps an event with a unique id (the server skips a batch sent twice) and the time it happened
export const createEvent = <TEvent extends object, TContext extends object>(
  event: TEvent,
  context: TContext,
  { now = Date.now, createId = () => crypto.randomUUID() }: { now?: () => number; createId?: () => string } = {},
): TEvent & TContext & EventEnvelope => ({ ...event, ...context, id: createId(), timestamp: now() });
