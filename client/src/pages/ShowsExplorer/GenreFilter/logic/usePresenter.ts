import { useTranslation } from 'react-i18next';

import { ALL_GENRES_VALUE } from '../constants';
import type { Props } from '../types';
import { buildGenreChips } from './utils/buildGenreChips';

export const usePresenter = ({ genres, selectedGenres, onGenreToggle, onReset }: Props) => {
  const { t } = useTranslation();

  return {
    hasGenres: genres.length > 0,
    groupLabel: t('genres.groupLabel'),
    chips: buildGenreChips(genres, selectedGenres, t('genres.all')),
    handleSelect: (value: string) => (value === ALL_GENRES_VALUE ? onReset() : onGenreToggle(value)),
  };
};
