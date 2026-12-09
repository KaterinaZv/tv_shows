import { useShowCardDesign } from '@/shared/hooks/useShowCardDesign';
import { joinClassNames } from '@/shared/utils/joinClassNames';

import styles from '../ShowList.module.css';
import type { Props } from '../types';

export const usePresenter = ({ shows }: Props) => ({
  shows,
  // Poster cards are narrow, so the list becomes a grid
  listClassName: joinClassNames(styles.list, useShowCardDesign() === 'poster' && styles.grid),
});
