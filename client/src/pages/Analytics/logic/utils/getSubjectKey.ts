import type { AnalyticsSubject } from '../../types';

// A stable string for a subject: React keys, selection and the query key of the history
export const getSubjectKey = (subject: AnalyticsSubject) =>
  subject.type === 'user' ? `user:${subject.email}` : `anonymous:${subject.anonymousId ?? '*'}`;
