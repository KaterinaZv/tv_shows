import { useTranslation } from 'react-i18next';

import { useBooking } from '../../logic/useBooking';

export const usePresenter = () => {
  const { t } = useTranslation();
  const { cinemas, choice, goToStep } = useBooking();

  return {
    title: t('booking.cinema.title'),
    cinemas,
    selectedId: choice.cinemaId,
    // Another cinema has other sessions and another hall: the later choices are dropped
    handleSelect: (cinemaId: string) => goToStep('session', cinemaId === choice.cinemaId ? choice : { cinemaId }),
  };
};
