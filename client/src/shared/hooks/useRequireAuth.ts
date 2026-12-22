import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';

import { ROUTES } from '@/routes/paths';

import { useCurrentUser } from './useCurrentUser';

// For pages with personal data: a guest goes to the login page and comes back to the same address after it
export const useRequireAuth = () => {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const { isAuthenticated, isPending } = useCurrentUser();
  const isGuest = !isPending && !isAuthenticated;

  useEffect(() => {
    if (isGuest) void navigate(ROUTES.login, { replace: true, state: { from: `${pathname}${search}` } });
  }, [isGuest, navigate, pathname, search]);

  return { isAuthenticated };
};
