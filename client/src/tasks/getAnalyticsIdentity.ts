import { getPersistentId } from '@/lib/analytics';
import { createStorage } from '@/lib/storage';
import { ANONYMOUS_ID_STORAGE_KEY, SESSION_ID_STORAGE_KEY } from '@/shared/constants/analytics';

// The browser is remembered across visits, the session lives while the tab is open (survives reloads)
const browserStorage = createStorage();
const tabStorage = createStorage({ getBackend: () => globalThis.sessionStorage });

// Who is acting, without personal data: the email is added by the server from the session token
export const getAnalyticsIdentity = () => {
  const browser = getPersistentId(browserStorage, ANONYMOUS_ID_STORAGE_KEY);
  const session = getPersistentId(tabStorage, SESSION_ID_STORAGE_KEY);

  return {
    anonymousId: browser.id,
    sessionId: session.id,
    isNewBrowser: browser.isNew,
    isNewSession: session.isNew,
  };
};
