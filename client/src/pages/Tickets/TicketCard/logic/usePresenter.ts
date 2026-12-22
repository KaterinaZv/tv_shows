import { useTranslation } from 'react-i18next';

import { formatSessionDateTime } from '@/shared/utils/formatSessionDateTime';

import type { Props } from '../types';

export const usePresenter = ({ ticket }: Props) => {
  const { t, i18n } = useTranslation();
  const { show, cinema, startsAt, seat } = ticket;

  return {
    title: show.name,
    posterUrl: show.imageUrl,
    posterAlt: t('show.posterAlt', { title: show.name }),
    dateTime: formatSessionDateTime(startsAt, i18n.language),
    place: `${cinema.name}, ${cinema.address}`,
    seat: t('tickets.seat', seat),
  };
};
