import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';

import { ROUTES } from '@/routes/paths';
import { useRequireAuth } from '@/shared/hooks/useRequireAuth';

import { NO_TICKETS } from '../constants';
import { useTickets } from './useTickets';

export const usePresenter = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated } = useRequireAuth();
  const { data, isPending, isError } = useTickets(isAuthenticated);
  const tickets = data?.items ?? NO_TICKETS;

  return {
    title: t('tickets.title'),
    subtitle: t('tickets.subtitle'),
    tickets,
    isLoading: isPending,
    loadingLabel: t('common.loading'),
    isEmpty: Boolean(data) && tickets.length === 0,
    emptyText: t('tickets.empty'),
    isError,
    errorText: t('tickets.loadError'),
    backLabel: t('auth.back'),
    handleBack: () => void navigate(ROUTES.home),
  };
};
