import { ROUTES } from '@/routes/paths';

// Where to go after login: the page that asked for it (see useRequireAuth), otherwise the search
export const getReturnPath = (state: unknown) =>
  typeof state === 'object' && state !== null && 'from' in state && typeof state.from === 'string'
    ? state.from
    : ROUTES.home;
