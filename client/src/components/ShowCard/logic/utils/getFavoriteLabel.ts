import type { TFunction } from 'i18next';

import type { FavoriteLabelParams } from '../../types';

// Screen reader label of the star: what clicking it will do for this user
export const getFavoriteLabel = ({ title, isFavorite, isAuthenticated }: FavoriteLabelParams, t: TFunction) => {
  if (!isAuthenticated) return t('favorites.loginToAdd', { title });

  return t(isFavorite ? 'favorites.remove' : 'favorites.add', { title });
};
