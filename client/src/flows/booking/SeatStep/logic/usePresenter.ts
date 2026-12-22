import type { Seat } from '@tv-shows/shared/tickets';
import { useTranslation } from 'react-i18next';

import { useBooking } from '../../logic/useBooking';
import { buildSeatRows } from './utils/buildSeatRows';

export const usePresenter = () => {
  const { t } = useTranslation();
  const { selection, choice, goToStep } = useBooking();
  const { cinema, session, seat } = selection;

  return {
    title: t('booking.seat.title'),
    screenLabel: t('booking.seat.screen'),
    rows: cinema && session ? buildSeatRows(cinema, session, seat) : [],
    selectedText: seat ? t('tickets.seat', seat) : t('booking.seat.hint'),
    nextLabel: t('booking.next'),
    isNextDisabled: !seat,
    // Trying different seats does not fill the browser history
    handleSelect: ({ row, number }: Seat) => goToStep('seat', { ...choice, seat: { row, number } }, { replace: true }),
    handleNext: () => goToStep('summary', choice),
  };
};
