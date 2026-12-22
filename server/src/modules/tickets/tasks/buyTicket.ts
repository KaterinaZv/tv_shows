import { randomUUID } from 'node:crypto';

import type { BuyTicketRequest, Ticket } from '@tv-shows/shared/tickets';

import { NotFoundError } from '@/shared/errors';
import { ticketsStore } from '@/stores/ticketsStore';
import { fetchShow } from '@/tasks/fetchShow';

import { isSeatFree } from '../utils/isSeatFree';
import { getCinemas } from './getCinemas';

// Use case: the user confirms the purchase. The client sends only ids, everything on the ticket comes from the server.
// Seats are checked against the mock schedule, not against tickets of other users
export const buyTicket = async (
  email: string,
  { showId, cinemaId, sessionId, seat }: BuyTicketRequest,
): Promise<Ticket> => {
  const cinema = getCinemas().cinemas.find((item) => item.id === cinemaId);
  const session = cinema?.sessions.find((item) => item.id === sessionId);

  if (!cinema || !session) throw new NotFoundError('Session not found');
  if (!isSeatFree(cinema, session, seat)) throw new NotFoundError('Seat is not available');

  const show = await fetchShow(showId);
  const ticket: Ticket = {
    id: randomUUID(),
    show: { id: show.id, name: show.name, imageUrl: show.imageUrl },
    cinema: { id: cinema.id, name: cinema.name, address: cinema.address },
    startsAt: session.startsAt,
    seat,
  };

  ticketsStore.set(email, [...ticketsStore.get(email), ticket]);

  return ticket;
};
