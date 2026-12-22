import type { Cinema } from '@tv-shows/shared/tickets';

import { CHOICE_PARAMS } from '../../constants';
import type { BookingSelection } from '../../types';
import { isSameSeat } from './isSameSeat';
import { parseSeat } from './parseSeat';

// Ids from the URL → the cinema, session and seat. Every level is looked up in the previous one,
// so an unknown cinema or a session that has already started drops everything chosen after it
export const getSelection = (cinemas: Cinema[], params: URLSearchParams): BookingSelection => {
  const cinema = cinemas.find((item) => item.id === params.get(CHOICE_PARAMS.cinema)) ?? null;
  const session = cinema?.sessions.find((item) => item.id === params.get(CHOICE_PARAMS.session)) ?? null;
  const seat = parseSeat(params.get(CHOICE_PARAMS.seat));
  const isSeatAvailable =
    cinema !== null &&
    session !== null &&
    seat !== null &&
    seat.row >= 1 &&
    seat.row <= cinema.rowsCount &&
    seat.number >= 1 &&
    seat.number <= cinema.seatsPerRow &&
    !session.takenSeats.some((takenSeat) => isSameSeat(takenSeat, seat));

  return { cinema, session, seat: isSeatAvailable ? seat : null };
};
