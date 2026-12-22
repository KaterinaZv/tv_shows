import type { Cinema, CinemaSession, Seat } from '@tv-shows/shared/tickets';

import type { BOOKING_STEPS } from './constants';

export type BookingStep = (typeof BOOKING_STEPS)[number];

// What the user has chosen so far, found in the schedule; null — not chosen yet or no longer available
export type BookingSelection = {
  cinema: Cinema | null;
  session: CinemaSession | null;
  seat: Seat | null;
};

// The same choice as it is kept in the URL
export type BookingChoice = {
  cinemaId?: string;
  sessionId?: string;
  seat?: Seat;
};
