// Analytics contract: every event the client may send, with its params. A typo in a name or a missing param
// is a type error on both sides

// Where a show card was when the user interacted with it
export type ShowSource = 'search' | 'favorites';

export type ShowRef = {
  showId: number;
  showName: string;
};

export type LoginFailureReason = 'invalid_email' | 'rejected' | 'network' | 'server';

export type AnalyticsEventParams = {
  // A new browser tab session; isReturning — the browser has been here before
  session_started: { isReturning: boolean; language: string; screenWidth: number; referrer: string | null };
  page_viewed: { path: string };
  // The final (debounced) query reached the server and results came back
  search_performed: { query: string; resultsCount: number };
  search_failed: { query: string; status: number | null };
  search_retried: { query: string };
  search_cleared: { previousQuery: string };
  genre_toggled: { query: string; genre: string; isSelected: boolean };
  genres_reset: { query: string; previousGenres: string[] };
  page_changed: { query: string; from: number; to: number };
  show_link_opened: ShowRef & { source: ShowSource };
  favorite_added: ShowRef & { source: ShowSource };
  favorite_removed: ShowRef & { source: ShowSource };
  favorite_failed: ShowRef & { source: ShowSource };
  // A guest tapped the star and was sent to the login page
  favorite_guest_clicked: ShowRef & { source: ShowSource };
  favorites_opened: { count: number };
  // The booking funnel: the button on a card → page_viewed of every step → a purchase
  ticket_buy_clicked: ShowRef & { source: ShowSource };
  ticket_purchased: ShowRef & { cinemaName: string };
  ticket_purchase_failed: ShowRef & { status: number | null };
  login_succeeded: Record<string, never>;
  login_failed: { reason: LoginFailureReason };
  logged_out: Record<string, never>;
  language_changed: { from: string; to: string };
  // Which variant of a feature flag the user actually got (A/B analysis)
  feature_flag_exposed: { name: string; value: string | boolean };
  connection_changed: { isOnline: boolean };
};

export type AnalyticsEventName = keyof AnalyticsEventParams;

export type AnalyticsEvent = {
  [Name in AnalyticsEventName]: { name: Name; params: AnalyticsEventParams[Name] };
}[AnalyticsEventName];

// An event as the client sends it: who (browser and tab session) and when
export type AnalyticsEventPayload = AnalyticsEvent & {
  id: string;
  timestamp: number;
  // Stable per browser (localStorage), lives across logins
  anonymousId: string;
  // One per browser tab (sessionStorage)
  sessionId: string;
};

// POST /api/analytics/events — 204 No Content. The user is taken from the Authorization header, not from the body
export type AnalyticsEventsRequest = {
  events: AnalyticsEventPayload[];
};

// The page with analytics needs the admin key in this header
export const ADMIN_KEY_HEADER = 'X-Admin-Key';

export type AnalyticsActivity = {
  eventsCount: number;
  sessionsCount: number;
  firstSeenAt: number;
  lastSeenAt: number;
};

export type AnalyticsUserSummary = AnalyticsActivity & {
  email: string;
};

// A browser that did something without logging in
export type AnalyticsVisitorSummary = AnalyticsActivity & {
  anonymousId: string;
  // Emails this browser logged in with later (or earlier): links anonymous history to users
  loggedInAs: string[];
};

// GET /api/analytics/users — most recently active first
export type AnalyticsUsersResponse = {
  users: AnalyticsUserSummary[];
  anonymous: {
    eventsCount: number;
    visitors: AnalyticsVisitorSummary[];
  };
};

// userEmail is null for an action done without logging in
export type AnalyticsTimelineEvent = AnalyticsEventPayload & {
  userEmail: string | null;
};

// GET /api/analytics/users/:email/events, /api/analytics/anonymous/events, /api/analytics/anonymous/:anonymousId/events
// Oldest first. A user's history includes what their browsers did before logging in
export type AnalyticsTimelineResponse = {
  events: AnalyticsTimelineEvent[];
};
