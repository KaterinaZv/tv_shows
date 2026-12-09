// "9 Dec, 14:02" in the interface language
export const formatDateTime = (timestamp: number, locale: string) =>
  new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(
    timestamp,
  );
