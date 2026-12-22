import type { Cinema, CinemaSession, Seat } from '@tv-shows/shared/tickets';

import { isSameSeat } from '../../../logic/utils/isSameSeat';
import type { SeatRow } from '../../types';

// The hall as rows of seats with their state for the chosen session
export const buildSeatRows = (
  { rowsCount, seatsPerRow }: Cinema,
  { takenSeats }: CinemaSession,
  selectedSeat: Seat | null,
): SeatRow[] =>
  Array.from({ length: rowsCount }, (_, rowIndex) => ({
    row: rowIndex + 1,
    seats: Array.from({ length: seatsPerRow }, (__, seatIndex) => {
      const seat = { row: rowIndex + 1, number: seatIndex + 1 };

      return {
        ...seat,
        isTaken: takenSeats.some((takenSeat) => isSameSeat(takenSeat, seat)),
        isSelected: selectedSeat !== null && isSameSeat(selectedSeat, seat),
      };
    }),
  }));
