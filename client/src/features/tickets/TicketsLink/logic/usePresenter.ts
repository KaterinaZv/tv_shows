import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router';

import { ROUTES } from '@/routes/paths';
import { useCurrentUser } from '@/shared/hooks/useCurrentUser';

import { useIsBuyTicketEnabled } from '../../logic/useIsBuyTicketEnabled';

export const usePresenter = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { isAuthenticated } = useCurrentUser();
  const isEnabled = useIsBuyTicketEnabled();

  return {
    // Tickets are personal: a guest does not get the button
    isVisible: isEnabled && isAuthenticated,
    icon: '🎟️',
    label: t('tickets.title'),
    ariaCurrent: pathname === ROUTES.tickets ? ('page' as const) : undefined,
    handleClick: () => void navigate(ROUTES.tickets),
  };
};
