import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { Props } from '../types';

export const usePresenter = ({ isRejected, onSubmit }: Props) => {
  const { t } = useTranslation();
  const [key, setKey] = useState('');
  const trimmedKey = key.trim();

  const handleSubmit = () => {
    if (trimmedKey) onSubmit(trimmedKey);
  };

  return {
    title: t('analytics.access.title'),
    text: t('analytics.access.text'),
    key,
    keyLabel: t('analytics.access.label'),
    submitLabel: t('analytics.access.submit'),
    isSubmitDisabled: !trimmedKey,
    errorText: isRejected ? t('analytics.access.rejected') : null,
    handleKeyChange: setKey,
    handleKeyDown: (pressedKey: string) => {
      if (pressedKey === 'Enter') handleSubmit();
    },
    handleSubmit,
  };
};
