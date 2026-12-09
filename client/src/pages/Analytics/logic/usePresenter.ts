import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router';

import { getErrorStatus } from '@/api/utils/getErrorStatus';

import { NO_ANONYMOUS, NO_USERS, SEARCH_PARAMS } from '../constants';
import type { AnalyticsSubject } from '../types';
import { useAnalyticsUsers } from './useAnalyticsUsers';
import { buildSearchParams } from './utils/buildSearchParams';
import { parseSubject } from './utils/parseSubject';

export const usePresenter = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const adminKey = searchParams.get(SEARCH_PARAMS.key) ?? '';
  const subject = parseSubject(searchParams);
  const { data, isPending, isError, error } = useAnalyticsUsers(adminKey);
  const isAccessDenied = getErrorStatus(error) === 403;
  const users = data?.users ?? NO_USERS;
  const anonymous = data?.anonymous ?? NO_ANONYMOUS;

  return {
    title: t('analytics.title'),
    subtitle: t('analytics.subtitle'),
    loadingLabel: t('common.loading'),
    isLoading: isPending,
    isAccessDenied,
    // A key was given but the server rejected it — not just "no key yet"
    isKeyRejected: isAccessDenied && adminKey.length > 0,
    isError: isError && !isAccessDenied,
    errorText: t('analytics.loadError'),
    hasData: Boolean(data),
    isEmpty: Boolean(data) && users.length === 0 && anonymous.eventsCount === 0,
    emptyText: t('analytics.empty'),
    users,
    anonymous,
    subject,
    adminKey,
    handleKeySubmit: (key: string) => setSearchParams(buildSearchParams(key, subject)),
    handleSubjectSelect: (nextSubject: AnalyticsSubject) => setSearchParams(buildSearchParams(adminKey, nextSubject)),
  };
};
