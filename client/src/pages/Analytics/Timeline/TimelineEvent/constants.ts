import type { AnalyticsEventName } from '@tv-shows/shared/analytics';

// Icons make the kind of action visible at a glance; a Record — a new event without an icon is a type error
export const EVENT_ICONS: Record<AnalyticsEventName, string> = {
  session_started: '🚪',
  page_viewed: '📄',
  search_performed: '🔍',
  search_failed: '⚠️',
  search_retried: '🔁',
  search_cleared: '🧹',
  genre_toggled: '🏷️',
  genres_reset: '🏷️',
  page_changed: '📑',
  show_link_opened: '🔗',
  favorite_added: '★',
  favorite_removed: '☆',
  favorite_failed: '⚠️',
  favorite_guest_clicked: '🔒',
  favorites_opened: '📂',
  ticket_buy_clicked: '🎬',
  ticket_purchased: '🎟️',
  ticket_purchase_failed: '⚠️',
  login_succeeded: '🔓',
  login_failed: '⛔',
  logged_out: '👋',
  language_changed: '🌐',
  feature_flag_exposed: '🧪',
  connection_changed: '📶',
};
