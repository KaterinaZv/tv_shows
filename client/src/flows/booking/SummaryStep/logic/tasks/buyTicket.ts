import type { BuyTicketRequest, Ticket } from '@tv-shows/shared/tickets';

import { httpClient } from '@/api/httpClient';

// Confirms the purchase: the backend creates the ticket and keeps it for the logged-in user
export const buyTicket = (body: BuyTicketRequest) => httpClient.post<Ticket>('/api/tickets', { body });
