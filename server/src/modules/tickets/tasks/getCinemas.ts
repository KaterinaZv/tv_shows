import type { CinemasResponse } from '@tv-shows/shared/tickets';

import { CINEMAS } from '../constants';
import { buildSessions } from '../utils/buildSessions';

// Use case: the user chooses where and when to watch. Every show is on in every cinema (mock data)
export const getCinemas = (): CinemasResponse => {
  const sessions = buildSessions(Date.now());

  return { cinemas: CINEMAS.map((cinema) => ({ ...cinema, sessions })) };
};
