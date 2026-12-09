import type { TFunction } from 'i18next';

import type { Props } from '../../types';

// "Searching…", "Found 10 shows for “dark”" or "2 of 10 shows · Comedy, Drama"
export const getResultsSummary = ({ query, total, filtered, genres, isUpdating }: Props, t: TFunction) => {
  if (isUpdating) return t('results.searching', { query });

  if (genres.length > 0) return t('results.filtered', { count: total, filtered, genres: genres.join(', ') });

  return t('results.found', { count: total, query });
};
