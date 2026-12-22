import { CINEMA_TIME_ZONE } from '@tv-shows/shared/tickets';

// "19:30" in the time zone of the cinema
export const formatSessionTime = (startsAt: number, locale: string) =>
  new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone: CINEMA_TIME_ZONE }).format(startsAt);
