import type { CinemaSession } from '@tv-shows/shared/tickets';

import type { SessionDay } from '../../types';
import { formatSessionDay } from './formatSessionDay';
import { formatSessionTime } from './formatSessionTime';

// Sessions come sorted by time, so the days keep their order
export const groupSessionsByDay = (
  sessions: CinemaSession[],
  selectedId: string | undefined,
  locale: string,
): SessionDay[] => {
  const days = new Map<string, SessionDay>();

  sessions.forEach(({ id, startsAt }) => {
    const day = formatSessionDay(startsAt, locale);
    const group = days.get(day) ?? { day, sessions: [] };

    group.sessions.push({ id, time: formatSessionTime(startsAt, locale), isSelected: id === selectedId });
    days.set(day, group);
  });

  return [...days.values()];
};
