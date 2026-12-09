import { ADMIN_KEY_HEADER } from '@tv-shows/shared/analytics';

// Admin endpoints check the key in a header: it does not end up in server logs as part of the URL
export const buildAdminHeaders = (adminKey: string) => ({ [ADMIN_KEY_HEADER]: adminKey });
