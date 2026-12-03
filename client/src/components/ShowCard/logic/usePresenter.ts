import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';

import { ROUTES } from '@/shared/constants/routes';
import { useCurrentUser } from '@/shared/hooks/useCurrentUser';
import { useShowCardDesign } from '@/shared/hooks/useShowCardDesign';
import { showToast } from '@/tasks/showToast';

import styles from '../ShowCard.module.css';
import type { Props } from '../types';
import { formatYears } from '../utils';
import { useToggleFavorite } from './useToggleFavorite';

export const usePresenter = ({ show }: Props) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated } = useCurrentUser();
  const { mutate, isPending } = useToggleFavorite();
  // Feature flag showCardDesign: switches the design for everyone, live
  const design = useShowCardDesign();
  // Optimistic: while the request is in flight the star already shows the new state
  const isFavorite = isPending ? !show.isFavorite : show.isFavorite;
  const rating = show.rating ? `★ ${show.rating.toFixed(1)}` : null;

  return {
    containerClassName: design === 'poster' ? `${styles.container} ${styles.posterDesign}` : styles.container,
    title: show.name,
    posterUrl: show.imageUrl,
    posterAlt: t('show.posterAlt', { title: show.name }),
    posterPlaceholder: show.name.slice(0, 1).toUpperCase(),
    rating,
    // Leaves room for the rating badge in the top right corner of a horizontal card
    bodyClassName: rating ? `${styles.body} ${styles.bodyWithRating}` : styles.body,
    meta: [formatYears(show, t), show.channel, show.language].filter(Boolean).join(' · '),
    genres: show.genres,
    summary: show.summary || t('show.noSummary'),
    tvmazeUrl: show.url,
    linkLabel: t('show.openOnTvmaze'),
    isFavorite,
    favoriteIcon: isFavorite ? '★' : '☆',
    favoriteLabel: t(isAuthenticated ? (isFavorite ? 'favorites.remove' : 'favorites.add') : 'favorites.loginToAdd', {
      title: show.name,
    }),
    favoriteClassName: isFavorite ? `${styles.favorite} ${styles.favoriteActive}` : styles.favorite,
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
