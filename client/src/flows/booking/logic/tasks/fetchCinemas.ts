import type { CinemasResponse } from '@tv-shows/shared/tickets';

import { httpClient } from '@/api/httpClient';

// Cinemas with their halls and upcoming sessions
export const fetchCinemas = async (signal?: AbortSignal) =>
  (await httpClient.get<CinemasResponse>('/api/tickets/cinemas', { signal })).cinemas;
