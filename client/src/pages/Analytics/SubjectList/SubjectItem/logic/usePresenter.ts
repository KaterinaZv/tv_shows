import { joinClassNames } from '@/shared/utils/joinClassNames';

import styles from '../SubjectItem.module.css';
import type { Props } from '../types';

export const usePresenter = ({ item, onSelect }: Props) => ({
  title: item.title,
  meta: item.meta,
  hint: item.hint,
  isSelected: item.isSelected,
  className: joinClassNames(styles.item, item.isSelected && styles.selected),
  handleClick: () => onSelect(item.subject),
});
