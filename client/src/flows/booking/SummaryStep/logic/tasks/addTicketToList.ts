import type { Ticket, TicketsResponse } from '@tv-shows/shared/tickets';

// The new ticket takes its place in the list: soonest first, the same order as the server's
export const addTicketToList = ({ items }: TicketsResponse, ticket: Ticket): TicketsResponse => ({
  items: [...items, ticket].sort((a, b) => a.startsAt - b.startsAt),
});
