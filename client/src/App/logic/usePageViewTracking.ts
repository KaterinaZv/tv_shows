import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

import { ROUTES } from '@/shared/constants/routes';
import { trackEvent } from '@/tasks/trackEvent';

// Every page the user opens. The analytics page itself is not tracked: it is an admin tool, not the product
export const usePageViewTracking = () => {
  const { pathname } = useLocation();
  // StrictMode runs effects twice in development: one page view per path change
  const lastPathname = useRef<string | null>(null);

  useEffect(() => {
    if (pathname === lastPathname.current) return;

    lastPathname.current = pathname;

    if (pathname !== ROUTES.analytics) trackEvent({ name: 'page_viewed', params: { path: pathname } });
  }, [pathname]);
};
