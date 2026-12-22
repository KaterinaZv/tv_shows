import type { TicketsResponse } from '@tv-shows/shared/tickets';

import { ticketsStore } from '@/stores/ticketsStore';

// Use case: the user opens their upcoming visits — soonest first, past ones are not shown
export const getTickets = (email: string): TicketsResponse => {
  const now = Date.now();

  return {
    items: ticketsStore
      .get(email)
      .filter((ticket) => ticket.startsAt > now)
      .sort((a, b) => a.startsAt - b.startsAt),
  };
};
