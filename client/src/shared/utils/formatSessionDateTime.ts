import { CINEMA_TIME_ZONE } from '@tv-shows/shared/tickets';

// "Wednesday, 23 December, 19:30" — always in the time zone of the cinema, not of the browser
export const formatSessionDateTime = (startsAt: number, locale: string) =>
  new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: CINEMA_TIME_ZONE,
  }).format(startsAt);
