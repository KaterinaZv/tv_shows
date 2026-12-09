import type { StoredAnalyticsEvent } from '../../../stores/types';

export const groupEventsBy = (events: StoredAnalyticsEvent[], getKey: (event: StoredAnalyticsEvent) => string) => {
  const groups = new Map<string, StoredAnalyticsEvent[]>();

  events.forEach((event) => {
    const key = getKey(event);

    groups.set(key, [...(groups.get(key) ?? []), event]);
  });

  return groups;
};
