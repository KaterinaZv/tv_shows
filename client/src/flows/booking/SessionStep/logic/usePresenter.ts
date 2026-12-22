import { useTranslation } from 'react-i18next';

import { useBooking } from '../../logic/useBooking';
import { groupSessionsByDay } from './utils/groupSessionsByDay';

export const usePresenter = () => {
  const { t, i18n } = useTranslation();
  const { selection, choice, goToStep } = useBooking();

  return {
    title: t('booking.session.title'),
    days: groupSessionsByDay(selection.cinema?.sessions ?? [], choice.sessionId, i18n.language),
    // Another session has other free seats: the chosen seat is dropped
    handleSelect: (sessionId: string) =>
      goToStep('seat', sessionId === choice.sessionId ? choice : { cinemaId: choice.cinemaId, sessionId }),
  };
};
