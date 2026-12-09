import { useTranslation } from 'react-i18next';

import type { Props } from '../types';
import { getResultsSummary } from './utils/getResultsSummary';

export const usePresenter = (props: Props) => {
  const { t } = useTranslation();

  return {
    summary: getResultsSummary(props, t),
  };
};
