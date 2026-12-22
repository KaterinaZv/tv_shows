import type { BuyTicketRequest } from '@tv-shows/shared/tickets';

const isPositiveInt = (value: unknown): value is number => Number.isInteger(value) && Number(value) > 0;

const parseSeat = (seat: unknown) =>
  typeof seat === 'object' &&
  seat !== null &&
  'row' in seat &&
  'number' in seat &&
  isPositiveInt(seat.row) &&
  isPositiveInt(seat.number)
    ? { row: seat.row, number: seat.number }
    : null;

// Body of POST /api/tickets, null if anything is missing or has a wrong type
export const parseBuyTicketRequest = (body: unknown): BuyTicketRequest | null => {
  if (typeof body !== 'object' || body === null) return null;
  if (!('showId' in body) || !('cinemaId' in body) || !('sessionId' in body) || !('seat' in body)) return null;

  const { showId, cinemaId, sessionId } = body;
  const seat = parseSeat(body.seat);

  return isPositiveInt(showId) && typeof cinemaId === 'string' && typeof sessionId === 'string' && seat
    ? { showId, cinemaId, sessionId, seat }
    : null;
};
