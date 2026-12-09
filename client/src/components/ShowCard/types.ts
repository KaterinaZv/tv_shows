import type { ShowSource } from '@tv-shows/shared/analytics';
import type { Show } from '@tv-shows/shared/shows';

export type Props = {
  show: Show;
  // Where the card is shown: analytics compares search results with the favorites list
  source: ShowSource;
};

export type ToggleFavoriteParams = {
  show: Show;
};

export type FavoriteLabelParams = {
  title: string;
  isFavorite: boolean;
  isAuthenticated: boolean;
};
