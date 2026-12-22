import { useTranslation } from 'react-i18next';
import { generatePath, useNavigate } from 'react-router';

import { ROUTES } from '@/routes/paths';
import { trackEvent } from '@/tasks/trackEvent';

import { useIsBuyTicketEnabled } from '../../logic/useIsBuyTicketEnabled';
import type { Props } from '../types';

// Knows only the address of the booking flow: the flow itself asks a guest to log in
export const usePresenter = ({ show, source }: Props) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return {
    isVisible: useIsBuyTicketEnabled(),
    label: t('tickets.buy'),
    ariaLabel: t('tickets.buyAria', { title: show.name }),
    handleClick: () => {
      trackEvent({ name: 'ticket_buy_clicked', params: { showId: show.id, showName: show.name, source } });
      void navigate(generatePath(ROUTES.booking, { showId: String(show.id) }));
    },
  };
};
