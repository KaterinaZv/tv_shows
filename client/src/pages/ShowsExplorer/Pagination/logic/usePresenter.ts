import { useTranslation } from 'react-i18next';

import type { Props } from '../types';
import { buildPageButtons } from './utils/buildPageButtons';

export const usePresenter = ({ page, totalPages, onPageChange }: Props) => {
  const { t } = useTranslation();

  return {
    ariaLabel: t('pagination.ariaLabel'),
    prevLabel: t('pagination.prev'),
    nextLabel: t('pagination.next'),
    pages: buildPageButtons(totalPages, page, t),
    isPrevDisabled: page <= 1,
    isNextDisabled: page >= totalPages,
    handlePrev: () => onPageChange(page - 1),
    handleNext: () => onPageChange(page + 1),
    handlePageSelect: onPageChange,
  };
};
