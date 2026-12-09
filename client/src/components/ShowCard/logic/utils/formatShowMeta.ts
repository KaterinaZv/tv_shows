import type { Show } from '@tv-shows/shared/shows';
import type { TFunction } from 'i18next';

import { formatYears } from './formatYears';

// "2017 — 2020 · Netflix · German"; missing parts are skipped
export const formatShowMeta = (show: Show, t: TFunction) =>
  [formatYears(show, t), show.channel, show.language].filter(Boolean).join(' · ');
