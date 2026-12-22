import type { Ticket } from '@tv-shows/shared/tickets';

// In-memory "table" of bought tickets: every user (email) has their own list. Lives as long as the process
const tickets: Record<string, Ticket[]> = {};

export const ticketsStore = {
  get: (email: string): Ticket[] => tickets[email] ?? [],
  set: (email: string, userTickets: Ticket[]) => {
    tickets[email] = userTickets;
  },
};
