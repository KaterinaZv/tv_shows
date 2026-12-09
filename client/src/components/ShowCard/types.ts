import type { Show } from '@tv-shows/shared/shows';

export type Props = {
  show: Show;
};

export type ToggleFavoriteParams = {
  show: Show;
};

export type FavoriteLabelParams = {
  title: string;
  isFavorite: boolean;
  isAuthenticated: boolean;
};
