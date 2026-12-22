// Root query keys: favorites change both the favorites list and the star state in search results
export const SHOWS_QUERY_KEY = ['shows'] as const;

export const FAVORITES_QUERY_KEY = ['favorites'] as const;

// Tickets bought by the user: the list is on its own page, the booking flow adds to it
export const TICKETS_QUERY_KEY = ['tickets'] as const;

// Who is logged in: login and logout change it, and with it everything personal (favorites, stars, tickets)
export const CURRENT_USER_QUERY_KEY = ['currentUser'] as const;

// Feature flags: loaded once, then kept up to date by the server-sent events stream
export const FEATURE_FLAGS_QUERY_KEY = ['featureFlags'] as const;
