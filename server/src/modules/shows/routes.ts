import type { ApiErrorResponse } from '@tv-shows/shared/shows';
import { Router } from 'express';

import { parsePositiveInt } from '@/shared/utils/parsePositiveInt';

import { getShow } from './tasks/getShow';
import { getShowsPage } from './tasks/getShowsPage';
import { parseShowsPageQuery } from './utils/parseShowsPageQuery';

export const showsRoutes = Router();

// GET /api/shows?q=murder&genres=Comedy,Drama&page=2
showsRoutes.get('/', async (request, response) => {
  const params = parseShowsPageQuery(request.query);

  if (!params) {
    const body: ApiErrorResponse = { message: 'Invalid query: q is required, page must be a positive integer' };

    response.status(400).json(body);

    return;
  }

  response.json(await getShowsPage({ ...params, userEmail: response.locals.userEmail }));
});

// GET /api/shows/139
showsRoutes.get('/:showId', async (request, response) => {
  const showId = parsePositiveInt(request.params.showId);

  if (!showId) {
    const body: ApiErrorResponse = { message: 'showId must be a positive integer' };

    response.status(400).json(body);

    return;
  }

  response.json(await getShow(showId, response.locals.userEmail));
});
