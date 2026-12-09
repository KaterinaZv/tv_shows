import type { ApiErrorResponse } from '@tv-shows/shared/shows';
import { Router } from 'express';

import { requireAdminKey } from '../../middleware/requireAdminKey';
import { getAnalyticsUsers } from './tasks/getAnalyticsUsers';
import { getAnonymousTimeline } from './tasks/getAnonymousTimeline';
import { getUserTimeline } from './tasks/getUserTimeline';
import { recordEvents } from './tasks/recordEvents';
import { parseEventsBatch } from './utils/parseEventsBatch';

export const analyticsRoutes = Router();

// POST /api/analytics/events { events } — open to everyone, guests included
analyticsRoutes.post('/events', (request, response) => {
  const events = parseEventsBatch(request.body);

  if (!events) {
    const body: ApiErrorResponse = { message: 'events must be a non-empty array of valid analytics events' };

    response.status(400).json(body);

    return;
  }

  recordEvents(events, response.locals.userEmail);
  response.status(204).end();
});

// Reading analytics shows every user's actions: admin only
analyticsRoutes.use(requireAdminKey);

// GET /api/analytics/users
analyticsRoutes.get('/users', (_request, response) => {
  response.json(getAnalyticsUsers());
});

// GET /api/analytics/users/:email/events
analyticsRoutes.get('/users/:email/events', (request, response) => {
  response.json(getUserTimeline(request.params.email));
});

// GET /api/analytics/anonymous/events — all anonymous actions
analyticsRoutes.get('/anonymous/events', (_request, response) => {
  response.json(getAnonymousTimeline(null));
});

// GET /api/analytics/anonymous/:anonymousId/events — one anonymous browser
analyticsRoutes.get('/anonymous/:anonymousId/events', (request, response) => {
  response.json(getAnonymousTimeline(request.params.anonymousId));
});
