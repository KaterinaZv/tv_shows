import type { CinemaHall, DailySession } from './types';

// Mock data: there is no real booking system behind it
export const CINEMAS: CinemaHall[] = [
  { id: 'aurora', name: 'Aurora', address: 'Tverskaya St, 12', rowsCount: 6, seatsPerRow: 8 },
  { id: 'kosmos', name: 'Kosmos IMAX', address: 'Mira Ave, 109', rowsCount: 8, seatsPerRow: 8 },
  { id: 'pioneer', name: 'Pioneer', address: 'Kutuzov Ave, 21', rowsCount: 5, seatsPerRow: 7 },
];

// Taken seats fit the smallest hall
export const DAILY_SESSIONS: DailySession[] = [
  {
    hours: 12,
    minutes: 30,
    takenSeats: [
      { row: 3, number: 4 },
      { row: 3, number: 5 },
    ],
  },
  {
    hours: 16,
    minutes: 0,
    takenSeats: [
      { row: 2, number: 1 },
      { row: 4, number: 3 },
      { row: 4, number: 4 },
      { row: 5, number: 6 },
    ],
  },
  {
    hours: 19,
    minutes: 30,
    takenSeats: [
      { row: 3, number: 3 },
      { row: 3, number: 4 },
      { row: 3, number: 5 },
      { row: 4, number: 2 },
      { row: 4, number: 5 },
      { row: 4, number: 6 },
      { row: 5, number: 1 },
    ],
  },
];

// Today and the next three days
export const SCHEDULE_DAYS = 4;

export const MINUTE_MS = 60 * 1000;

// CINEMA_TIME_ZONE (Europe/Moscow) is UTC+3 all year round, without daylight saving time
export const CINEMA_UTC_OFFSET_MS = 3 * 60 * MINUTE_MS;
