import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';

import { ROUTES } from '@/shared/constants/routes';
import { useCurrentUser } from '@/shared/hooks/useCurrentUser';
import { useShowCardDesign } from '@/shared/hooks/useShowCardDesign';
import { joinClassNames } from '@/shared/utils/joinClassNames';
import { showToast } from '@/tasks/showToast';

import styles from '../ShowCard.module.css';
import type { Props } from '../types';
import { useToggleFavorite } from './useToggleFavorite';
import { formatRating } from './utils/formatRating';
import { formatShowMeta } from './utils/formatShowMeta';
import { getDisplayedFavorite } from './utils/getDisplayedFavorite';
import { getFavoriteLabel } from './utils/getFavoriteLabel';
import { getPosterPlaceholder } from './utils/getPosterPlaceholder';

export const usePresenter = ({ show }: Props) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated } = useCurrentUser();
  const { mutate, isPending } = useToggleFavorite();
  // Feature flag showCardDesign: switches the design for everyone, live
  const design = useShowCardDesign();
  const isFavorite = getDisplayedFavorite(show.isFavorite, isPending);
  const rating = formatRating(show.rating);

  return {
    containerClassName: joinClassNames(styles.container, design === 'poster' && styles.posterDesign),
    title: show.name,
    posterUrl: show.imageUrl,
    posterAlt: t('show.posterAlt', { title: show.name }),
    posterPlaceholder: getPosterPlaceholder(show.name),
    rating,
    // Leaves room for the rating badge in the top right corner of a horizontal card
    bodyClassName: joinClassNames(styles.body, rating && styles.bodyWithRating),
    meta: formatShowMeta(show, t),
    genres: show.genres,
    summary: show.summary || t('show.noSummary'),
    tvmazeUrl: show.url,
    linkLabel: t('show.openOnTvmaze'),
    isFavorite,
    favoriteIcon: isFavorite ? '★' : '☆',
    favoriteLabel: getFavoriteLabel({ title: show.name, isFavorite, isAuthenticated }, t),
    favoriteClassName: joinClassNames(styles.favorite, isFavorite && styles.favoriteActive),
    isFavoritePending: isPending,
    handleFavoriteClick: () => {
      // Favorites are personal: a guest is sent to the login page instead
      if (!isAuthenticated) {
        showToast(t('auth.loginRequired'));
        void navigate(ROUTES.login);

        return;
      }

      mutate(
        { show },
        {
          onSuccess: (result) =>
            showToast(t(result.isFavorite ? 'favorites.added' : 'favorites.removed', { title: show.name })),
          onError: () => showToast(t('favorites.error'), 'error'),
        },
      );
    },
  };
};
