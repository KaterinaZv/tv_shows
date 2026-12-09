import type { AnalyticsUsersResponse } from '@tv-shows/shared/analytics';

import type { AnalyticsSubject } from '../types';

export type Props = {
  users: AnalyticsUsersResponse['users'];
  anonymous: AnalyticsUsersResponse['anonymous'];
  selected: AnalyticsSubject | null;
  onSelect: (subject: AnalyticsSubject) => void;
};

export type SubjectItemData = {
  key: string;
  subject: AnalyticsSubject;
  title: string;
  meta: string;
  hint: string | null;
  isSelected: boolean;
};
