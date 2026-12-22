import type { ShowSource } from '@tv-shows/shared/analytics';
import type { Show } from '@tv-shows/shared/shows';
import type { ReactNode } from 'react';

export type Props = {
  show: Show;
  // Where the card is shown: analytics compares search results with the favorites list
  source: ShowSource;
  // A slot for a button of a feature: the card itself does not depend on features (ARCHITECTURE.md, rule 18)
  action?: ReactNode;
};

export type ToggleFavoriteParams = {
  show: Show;
};

export type FavoriteLabelParams = {
  title: string;
  isFavorite: boolean;
  isAuthenticated: boolean;
};
