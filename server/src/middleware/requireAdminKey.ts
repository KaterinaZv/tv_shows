import { ADMIN_KEY_HEADER } from '@tv-shows/shared/analytics';
import type { ApiErrorResponse } from '@tv-shows/shared/shows';
import type { RequestHandler } from 'express';

import { env } from '../shared/env';

// Guards admin routes (analytics of all users). Without ADMIN_KEY (local development) everyone gets through
export const requireAdminKey: RequestHandler = (request, response, next) => {
  if (env.adminKey && request.get(ADMIN_KEY_HEADER) !== env.adminKey) {
    const body: ApiErrorResponse = { message: 'A valid admin key is required' };

    response.status(403).json(body);

    return;
  }

  next();
};
