import type { ApiErrorResponse } from '@tv-shows/shared/shows';
import { Router } from 'express';

import { buyTicket } from './tasks/buyTicket';
import { getCinemas } from './tasks/getCinemas';
import { getTickets } from './tasks/getTickets';
import { parseBuyTicketRequest } from './utils/parseBuyTicketRequest';

export const ticketsRoutes = Router();

// The router is mounted behind requireAuth, so userEmail is always set here

// GET /api/tickets
ticketsRoutes.get('/', (_request, response) => {
  response.json(getTickets(response.locals.userEmail!));
});

// GET /api/tickets/cinemas
ticketsRoutes.get('/cinemas', (_request, response) => {
  response.json(getCinemas());
});

// POST /api/tickets { showId, cinemaId, sessionId, seat }
ticketsRoutes.post('/', async (request, response) => {
  const params = parseBuyTicketRequest(request.body);

  if (!params) {
    const body: ApiErrorResponse = { message: 'showId, cinemaId, sessionId and seat are required' };

    response.status(400).json(body);

    return;
  }

  response.status(201).json(await buyTicket(response.locals.userEmail!, params));
});
