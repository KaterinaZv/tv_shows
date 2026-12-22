import { generatePath } from 'react-router';

import { ROUTES } from '@/routes/paths';

import { CHOICE_PARAMS } from '../../constants';
import type { BookingChoice, BookingStep } from '../../types';

// buildStepUrl('139', 'session', { cinemaId: 'aurora' }) → "/booking/139/session?cinema=aurora"
export const buildStepUrl = (showId: string, step: BookingStep, { cinemaId, sessionId, seat }: BookingChoice) => {
  const params = new URLSearchParams();

  if (cinemaId) params.set(CHOICE_PARAMS.cinema, cinemaId);
  if (sessionId) params.set(CHOICE_PARAMS.session, sessionId);
  if (seat) params.set(CHOICE_PARAMS.seat, `${seat.row}-${seat.number}`);

  return `${generatePath(ROUTES.bookingStep, { showId, step })}?${params}`;
};
