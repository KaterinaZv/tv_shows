import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { startAnalytics } from '@/tasks/startAnalytics';

// Analytics runs for the whole lifetime of the app: session, batch sending, connection changes
export const useAnalytics = () => {
  const { i18n } = useTranslation();

  useEffect(() => startAnalytics(i18n.resolvedLanguage ?? i18n.language), [i18n]);
};
