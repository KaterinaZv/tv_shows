import type { Cinema, Seat } from '@tv-shows/shared/tickets';

export type CinemaHall = Omit<Cinema, 'sessions'>;

// A session repeated every day at the same local time
export type DailySession = {
  hours: number;
  minutes: number;
  takenSeats: Seat[];
};
