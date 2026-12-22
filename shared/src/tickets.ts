import type { ShowData } from './shows';

// All cinemas are in one city: session times are shown in its time zone wherever the user is
export const CINEMA_TIME_ZONE = 'Europe/Moscow';

export type Seat = {
  row: number;
  number: number;
};

export type CinemaSession = {
  id: string;
  // Unix time in ms
  startsAt: number;
  takenSeats: Seat[];
};

export type Cinema = {
  id: string;
  name: string;
  address: string;
  rowsCount: number;
  seatsPerRow: number;
  // Upcoming sessions only, soonest first
  sessions: CinemaSession[];
};

// GET /api/tickets/cinemas
export type CinemasResponse = {
  cinemas: Cinema[];
};

// POST /api/tickets — 201 with the new Ticket. The buyer is taken from the Authorization header, not from the body
export type BuyTicketRequest = {
  showId: number;
  cinemaId: string;
  sessionId: string;
  seat: Seat;
};

export type Ticket = {
  id: string;
  show: Pick<ShowData, 'id' | 'name' | 'imageUrl'>;
  cinema: Pick<Cinema, 'id' | 'name' | 'address'>;
  startsAt: number;
  seat: Seat;
};

// GET /api/tickets — upcoming visits of the logged-in user, soonest first
export type TicketsResponse = {
  items: Ticket[];
};
