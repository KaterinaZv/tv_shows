import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';

import { getErrorStatus } from '@/api/utils/getErrorStatus';
import { ROUTES } from '@/routes/paths';
import { showToast } from '@/tasks/showToast';
import { trackEvent } from '@/tasks/trackEvent';

import { useBooking } from '../../logic/useBooking';
import { useBuyTicket } from './useBuyTicket';
import { buildSummaryRows } from './utils/buildSummaryRows';

export const usePresenter = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { show, selection } = useBooking();
  const { mutate, isPending } = useBuyTicket();
  const { cinema, session, seat } = selection;

  return {
    title: t('booking.summary.title'),
    rows: buildSummaryRows(show?.name ?? '', selection, t, i18n.language),
    confirmLabel: t(isPending ? 'booking.summary.confirming' : 'booking.summary.confirm'),
    isConfirmDisabled: isPending,
    handleConfirm: () => {
      if (!show || !cinema || !session || !seat) return;

      const showRef = { showId: show.id, showName: show.name };

      mutate(
        { showId: show.id, cinemaId: cinema.id, sessionId: session.id, seat },
        {
          onSuccess: () => {
            trackEvent({ name: 'ticket_purchased', params: { ...showRef, cinemaName: cinema.name } });
            showToast(t('tickets.bought', { title: show.name }));
            // The finished flow leaves the history: Back does not lead to the confirmation again
            void navigate(ROUTES.tickets, { replace: true });
          },
          onError: (error) => {
            trackEvent({ name: 'ticket_purchase_failed', params: { ...showRef, status: getErrorStatus(error) } });
            showToast(t('booking.summary.error'), 'error');
          },
        },
      );
    },
  };
};
