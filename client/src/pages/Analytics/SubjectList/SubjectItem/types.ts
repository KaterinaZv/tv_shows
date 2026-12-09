import type { AnalyticsSubject } from '../../types';
import type { SubjectItemData } from '../types';

export type Props = {
  item: SubjectItemData;
  onSelect: (subject: AnalyticsSubject) => void;
};
