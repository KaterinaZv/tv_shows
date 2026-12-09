// Adds events to the queue of unsent ones. While offline the queue grows: the oldest events are dropped first
export const appendToQueue = <TEvent>(queue: TEvent[], events: TEvent[], maxSize: number): TEvent[] =>
  [...queue, ...events].slice(-maxSize);
