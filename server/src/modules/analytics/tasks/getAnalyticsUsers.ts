import type { AnalyticsUsersResponse } from '@tv-shows/shared/analytics';

import { analyticsEventsStore } from '../../../stores/analyticsEventsStore';
import { groupEventsBy } from '../utils/groupEventsBy';
import { summarizeActivity } from '../utils/summarizeActivity';

// Use case: the list on the analytics page — users by email and anonymous browsers, most recently active first
export const getAnalyticsUsers = (): AnalyticsUsersResponse => {
  const events = analyticsEventsStore.get();
  const userEvents = events.filter((event) => event.userEmail !== null);
  const anonymousEvents = events.filter((event) => event.userEmail === null);

  // Which emails each browser has been logged in with: links anonymous visitors to users
  const emailsByBrowser = new Map<string, Set<string>>();

  userEvents.forEach(({ anonymousId, userEmail }) => {
    emailsByBrowser.set(anonymousId, (emailsByBrowser.get(anonymousId) ?? new Set()).add(userEmail!));
  });

  const users = [...groupEventsBy(userEvents, (event) => event.userEmail!)].map(([email, group]) => ({
    email,
    ...summarizeActivity(group),
  }));
  const visitors = [...groupEventsBy(anonymousEvents, (event) => event.anonymousId)].map(([anonymousId, group]) => ({
    anonymousId,
    loggedInAs: [...(emailsByBrowser.get(anonymousId) ?? [])],
    ...summarizeActivity(group),
  }));

  return {
    users: users.sort((a, b) => b.lastSeenAt - a.lastSeenAt),
    anonymous: {
      eventsCount: anonymousEvents.length,
      visitors: visitors.sort((a, b) => b.lastSeenAt - a.lastSeenAt),
    },
  };
};
