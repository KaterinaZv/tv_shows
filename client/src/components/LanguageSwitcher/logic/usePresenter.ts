import { useTranslation } from 'react-i18next';

import { SUPPORTED_LANGUAGES } from '@/i18n/constants';
import { trackEvent } from '@/tasks/trackEvent';

export const usePresenter = () => {
  const { t, i18n } = useTranslation();

  return {
    groupLabel: t('language.groupLabel'),
    options: SUPPORTED_LANGUAGES.map((language) => ({
      value: language,
      label: language.toUpperCase(),
      isActive: language === i18n.resolvedLanguage,
    })),
    handleSelect: (language: string) => {
      const currentLanguage = i18n.resolvedLanguage ?? i18n.language;

      if (language === currentLanguage) return;

      trackEvent({ name: 'language_changed', params: { from: currentLanguage, to: language } });
      void i18n.changeLanguage(language);
    },
  };
};
