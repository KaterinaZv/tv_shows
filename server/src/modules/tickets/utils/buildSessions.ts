import type { CinemaSession } from '@tv-shows/shared/tickets';

import { CINEMA_UTC_OFFSET_MS, DAILY_SESSIONS, MINUTE_MS, SCHEDULE_DAYS } from '../constants';

// Upcoming sessions counted from now. The id is the local date and time, so it stays the same on every request
export const buildSessions = (now: number): CinemaSession[] => {
  const today = new Date(now + CINEMA_UTC_OFFSET_MS);

  return Array.from({ length: SCHEDULE_DAYS }, (_, day) =>
    DAILY_SESSIONS.map(({ hours, minutes, takenSeats }) => {
      const localTime =
        Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() + day) +
        (hours * 60 + minutes) * MINUTE_MS;

      return {
        id: new Date(localTime).toISOString().slice(0, 16),
        startsAt: localTime - CINEMA_UTC_OFFSET_MS,
        takenSeats,
      };
    }),
  )
    .flat()
    .filter((session) => session.startsAt > now);
};
