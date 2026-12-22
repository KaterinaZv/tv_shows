import type { TFunction } from 'i18next';

import { formatSessionDateTime } from '@/shared/utils/formatSessionDateTime';

import type { BookingSelection } from '../../../types';
import type { SummaryRow } from '../../types';

export const buildSummaryRows = (
  showName: string,
  { cinema, session, seat }: BookingSelection,
  t: TFunction,
  locale: string,
): SummaryRow[] => {
  if (!cinema || !session || !seat) return [];

  return [
    { id: 'show', label: t('booking.summary.show'), value: showName },
    { id: 'cinema', label: t('booking.steps.cinema'), value: `${cinema.name}, ${cinema.address}` },
    { id: 'session', label: t('booking.steps.session'), value: formatSessionDateTime(session.startsAt, locale) },
    { id: 'seat', label: t('booking.steps.seat'), value: t('tickets.seat', seat) },
  ];
};
