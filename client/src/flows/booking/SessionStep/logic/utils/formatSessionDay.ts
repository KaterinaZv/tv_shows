import { CINEMA_TIME_ZONE } from '@tv-shows/shared/tickets';

// "Wed, 23 December" in the time zone of the cinema
export const formatSessionDay = (startsAt: number, locale: string) =>
  new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    timeZone: CINEMA_TIME_ZONE,
  }).format(startsAt);
