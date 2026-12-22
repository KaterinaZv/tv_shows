import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router';

import { useShowCardDesign } from '@/shared/hooks/useShowCardDesign';
import { joinClassNames } from '@/shared/utils/joinClassNames';
import { trackEvent } from '@/tasks/trackEvent';

import { NO_FAVORITES } from '../constants';
import styles from '../Favorites.module.css';
import { useFavorites } from './useFavorites';

export const usePresenter = () => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  // The page over which the drawer was opened. The header outlives pages, so leaving the page
  // (e.g. "Buy ticket" on a card inside the drawer) has to close the drawer
  const [openedOn, setOpenedOn] = useState<string | null>(null);

  if (openedOn !== null && openedOn !== pathname) setOpenedOn(null);

  const { data, isPending, isError } = useFavorites();
  const count = data?.count ?? 0;

  const design = useShowCardDesign();

  return {
    listClassName: joinClassNames(styles.list, design === 'poster' && styles.grid),
    isOpen: openedOn === pathname,
    count,
    buttonIcon: '★',
    buttonLabel: t('favorites.button'),
    buttonAriaLabel: t('favorites.buttonAria', { count }),
    drawerTitle: t('favorites.title'),
    closeLabel: t('favorites.close'),
    loadingLabel: t('common.loading'),
    shows: data?.items ?? NO_FAVORITES,
    isLoading: isPending,
    isEmpty: !isPending && !isError && count === 0,
    emptyText: t('favorites.empty'),
    isError,
    errorText: t('favorites.loadError'),
    handleOpen: () => {
      trackEvent({ name: 'favorites_opened', params: { count } });
      setOpenedOn(pathname);
    },
    handleClose: () => setOpenedOn(null),
  };
};
