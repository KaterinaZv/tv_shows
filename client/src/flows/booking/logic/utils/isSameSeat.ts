import type { Seat } from '@tv-shows/shared/tickets';

export const isSameSeat = (a: Seat, b: Seat) => a.row === b.row && a.number === b.number;
