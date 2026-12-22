import type { Show } from '@tv-shows/shared/shows';

import { httpClient } from '@/api/httpClient';

// The show the ticket is for: the flow may be opened by a link, without the search results
export const fetchShow = (showId: string, signal?: AbortSignal) =>
  httpClient.get<Show>(`/api/shows/${encodeURIComponent(showId)}`, { signal });
