import type { TFunction } from 'i18next';

import type { PageButtonData } from '../../types';

// One button per page, numbered from 1
export const buildPageButtons = (totalPages: number, currentPage: number, t: TFunction): PageButtonData[] =>
  Array.from({ length: totalPages }, (_, index) => ({
    number: index + 1,
    ariaLabel: t('pagination.page', { page: index + 1 }),
    isCurrent: index + 1 === currentPage,
  }));
