import type { TicketsResponse } from '@tv-shows/shared/tickets';

import { httpClient } from '@/api/httpClient';

// Upcoming visits of the logged-in user (identified by the session token), soonest first
export const fetchTickets = (signal?: AbortSignal) => httpClient.get<TicketsResponse>('/api/tickets', { signal });
