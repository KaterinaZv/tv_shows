import type { AnalyticsEventName } from '@tv-shows/shared/analytics';

// A Record, not an array: forgetting a new event of the contract here is a type error
export const KNOWN_EVENT_NAMES: Record<AnalyticsEventName, true> = {
  session_started: true,
  page_viewed: true,
  search_performed: true,
  search_failed: true,
  search_retried: true,
  search_cleared: true,
  genre_toggled: true,
  genres_reset: true,
  page_changed: true,
  show_link_opened: true,
  favorite_added: true,
  favorite_removed: true,
  favorite_failed: true,
  favorite_guest_clicked: true,
  favorites_opened: true,
  ticket_buy_clicked: true,
  ticket_purchased: true,
  ticket_purchase_failed: true,
  login_succeeded: true,
  login_failed: true,
  logged_out: true,
  language_changed: true,
  feature_flag_exposed: true,
  connection_changed: true,
};

// The client sends batches of up to 20 events; a bigger one is a bug or abuse
export const MAX_BATCH_SIZE = 100;

// Memory guard for the free Render instance: the oldest events are dropped first
export const MAX_STORED_EVENTS = 50_000;

export const MAX_ID_LENGTH = 64;
