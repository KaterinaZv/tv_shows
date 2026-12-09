import type { TFunction } from 'i18next';

import { isBadRequestError } from '@/api/utils/isBadRequestError';

import type { LoginErrorParams } from '../../types';

// Invalid email (our hint or the server's 400) or any other failure; null when there is nothing to say
export const getLoginErrorText = ({ isHintVisible, error }: LoginErrorParams, t: TFunction) => {
  if (isHintVisible || isBadRequestError(error)) return t('auth.invalidEmail');

  return error ? t('auth.error') : null;
};
