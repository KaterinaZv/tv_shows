import { startAutoFlush, subscribeToConnection } from '@/lib/analytics';
import { ANALYTICS_FLUSH_INTERVAL_MS } from '@/shared/constants/analytics';

import { flushEvents } from './flushEvents';
import { getAnalyticsIdentity } from './getAnalyticsIdentity';
import { trackEvent } from './trackEvent';

// Starts analytics for the app: the session event, batch sending and connection tracking.
// language comes from the presenter (tasks know nothing about i18n). Returns a function that stops everything
export const startAnalytics = (language: string) => {
  const { isNewBrowser, isNewSession } = getAnalyticsIdentity();

  // A reload of the same tab is not a new session
  if (isNewSession) {
    trackEvent({
      name: 'session_started',
      params: {
        isReturning: !isNewBrowser,
        language,
        screenWidth: window.innerWidth,
        referrer: document.referrer || null,
      },
    });
  }

  const stopFlushing = startAutoFlush({ flush: () => void flushEvents(), intervalMs: ANALYTICS_FLUSH_INTERVAL_MS });
  const unsubscribe = subscribeToConnection((isOnline) => {
    trackEvent({ name: 'connection_changed', params: { isOnline } });
  });

  return () => {
    stopFlushing();
    unsubscribe();
  };
};
