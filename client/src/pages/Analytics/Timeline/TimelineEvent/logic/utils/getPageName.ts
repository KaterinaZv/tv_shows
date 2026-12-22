import type { TFunction } from 'i18next';

// "/booking/139/seat" → "Booking: seat". An unknown path is shown as it is
export const getPageName = (path: string, t: TFunction) => {
  const pages: Record<string, string> = {
    '/': t('analytics.pages.home'),
    '/login': t('analytics.pages.login'),
    '/tickets': t('analytics.pages.tickets'),
    // The entrance to the flow shows its first screen
    '/booking/': t('analytics.pages.bookingCinema'),
    '/booking/cinema': t('analytics.pages.bookingCinema'),
    '/booking/session': t('analytics.pages.bookingSession'),
    '/booking/seat': t('analytics.pages.bookingSeat'),
    '/booking/summary': t('analytics.pages.bookingSummary'),
  };

  return pages[path.replace(/^\/booking\/\d+\/?/, '/booking/')] ?? path;
};
