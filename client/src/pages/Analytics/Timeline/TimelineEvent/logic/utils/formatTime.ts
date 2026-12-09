// "14:02:31" — events of one session are seconds apart
export const formatTime = (timestamp: number, locale: string) =>
  new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(timestamp);
