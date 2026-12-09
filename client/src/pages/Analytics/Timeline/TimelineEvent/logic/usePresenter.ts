import { useTranslation } from 'react-i18next';

import { EVENT_ICONS } from '../constants';
import type { Props } from '../types';
import { describeEvent } from './utils/describeEvent';
import { formatTime } from './utils/formatTime';
import { getEventBadge } from './utils/getEventBadge';

export const usePresenter = ({ event, context }: Props) => {
  const { t, i18n } = useTranslation();
  const { title, details } = describeEvent(event, t);

  return {
    icon: EVENT_ICONS[event.name],
    time: formatTime(event.timestamp, i18n.resolvedLanguage ?? i18n.language),
    title,
    details,
    badge: getEventBadge(event, context, t),
  };
};
