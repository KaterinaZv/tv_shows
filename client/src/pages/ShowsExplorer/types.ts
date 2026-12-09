import type { ShowsPageResponse } from '@tv-shows/shared/shows';

export type ShowsPageParams = {
  query: string;
  genres: string[];
  page: number;
};

export type GenreState = {
  resetKey: string;
  genres: string[];
};

export type SearchStatusFlags = {
  isIdle: boolean;
  isOffline: boolean;
  isError: boolean;
  isEmpty: boolean;
};

export type SearchFlagsParams = {
  searchQuery: string;
  total: number;
  isPending: boolean;
  isError: boolean;
  isPlaceholderData: boolean;
  // React Query paused the request because the browser is offline
  isPaused: boolean;
};

export type SearchFlags = {
  isIdle: boolean;
  isOffline: boolean;
  isInitialLoading: boolean;
  hasResults: boolean;
  isErrorState: boolean;
  isEmpty: boolean;
};

export type SearchTrackingParams = {
  searchQuery: string;
  data: ShowsPageResponse | undefined;
  error: Error | null;
  isPlaceholderData: boolean;
};
