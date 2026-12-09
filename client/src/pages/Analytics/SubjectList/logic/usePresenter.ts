import { useTranslation } from 'react-i18next';

import { getShortId } from '@/shared/utils/getShortId';

import { getSubjectKey } from '../../logic/utils/getSubjectKey';
import type { AnalyticsSubject } from '../../types';
import type { Props, SubjectItemData } from '../types';
import { formatActivity } from './utils/formatActivity';

export const usePresenter = ({ users, anonymous, selected, onSelect }: Props) => {
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage ?? i18n.language;
  const selectedKey = selected ? getSubjectKey(selected) : null;

  const toItem = (subject: AnalyticsSubject, title: string, meta: string, hint: string | null): SubjectItemData => ({
    key: getSubjectKey(subject),
    subject,
    title,
    meta,
    hint,
    isSelected: getSubjectKey(subject) === selectedKey,
  });

  return {
    usersTitle: t('analytics.list.users'),
    hasUsers: users.length > 0,
    noUsersText: t('analytics.list.noUsers'),
    userItems: users.map((user) =>
      toItem({ type: 'user', email: user.email }, user.email, formatActivity(user, t, locale), null),
    ),
    anonymousTitle: t('analytics.list.anonymous'),
    hasAnonymous: anonymous.eventsCount > 0,
    noAnonymousText: t('analytics.list.noAnonymous'),
    allAnonymousItem: toItem(
      { type: 'anonymous', anonymousId: null },
      t('analytics.list.allAnonymous'),
      t('analytics.list.events', { count: anonymous.eventsCount }),
      t('analytics.list.visitors', { count: anonymous.visitors.length }),
    ),
    visitorItems: anonymous.visitors.map((visitor) =>
      toItem(
        { type: 'anonymous', anonymousId: visitor.anonymousId },
        t('analytics.list.visitor', { id: getShortId(visitor.anonymousId) }),
        formatActivity(visitor, t, locale),
        visitor.loggedInAs.length > 0
          ? t('analytics.list.loggedInAs', { emails: visitor.loggedInAs.join(', ') })
          : null,
      ),
    ),
    handleSelect: onSelect,
  };
};
