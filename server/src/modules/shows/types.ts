export type ShowsPageParams = {
  // null for a guest: every show comes back with isFavorite = false
  userEmail: string | null;
  query: string;
  genres: string[];
  page: number;
};

export type Page<T> = {
  items: T[];
  page: number;
  totalPages: number;
};

// Query parameters of GET /api/shows after validation; the user comes from the session, not the query
export type ParsedShowsPageQuery = Omit<ShowsPageParams, 'userEmail'>;
