import type { BookingSelection, BookingStep } from '../../../types';

// The furthest screen the user may open: everything before it is already chosen
export const getFirstIncompleteStep = ({ cinema, session, seat }: BookingSelection): BookingStep => {
  if (!cinema) return 'cinema';
  if (!session) return 'session';
  if (!seat) return 'seat';

  return 'summary';
};
