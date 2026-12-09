import type { TFunction } from 'i18next';

import { getShortId } from '@/shared/utils/getShortId';

import type { AnalyticsSubject } from '../../../types';

export const getSubjectTitle = (subject: AnalyticsSubject, t: TFunction) => {
  if (subject.type === 'user') return subject.email;

  return subject.anonymousId
    ? t('analytics.list.visitor', { id: getShortId(subject.anonymousId) })
    : t('analytics.list.allAnonymous');
};
