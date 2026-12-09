import type { AutoFlushOptions } from './types';

// Sends the queue on a timer and when the page is hidden: a closed tab, a switched app on mobile.
// "hidden" is the last moment a page is guaranteed to run code, so the request there must survive unloading
export const startAutoFlush = ({ flush, intervalMs, target = window }: AutoFlushOptions) => {
  const intervalId = setInterval(() => flush('interval'), intervalMs);
  const handleVisibilityChange = () => {
    if (target.document.visibilityState === 'hidden') flush('hidden');
  };
  const handlePageHide = () => flush('hidden');

  target.document.addEventListener('visibilitychange', handleVisibilityChange);
  target.addEventListener('pagehide', handlePageHide);

  return () => {
    clearInterval(intervalId);
    target.document.removeEventListener('visibilitychange', handleVisibilityChange);
    target.removeEventListener('pagehide', handlePageHide);
  };
};
