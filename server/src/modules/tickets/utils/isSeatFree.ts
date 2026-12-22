import type { Cinema, CinemaSession, Seat } from '@tv-shows/shared/tickets';

// The seat exists in the hall and is not taken in the schedule
export const isSeatFree = (cinema: Cinema, session: CinemaSession, { row, number }: Seat) =>
  row <= cinema.rowsCount &&
  number <= cinema.seatsPerRow &&
  !session.takenSeats.some((seat) => seat.row === row && seat.number === number);
