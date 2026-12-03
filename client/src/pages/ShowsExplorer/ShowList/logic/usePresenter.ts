import { useShowCardDesign } from '@/shared/hooks/useShowCardDesign';

import styles from '../ShowList.module.css';
import type { Props } from '../types';

export const usePresenter = ({ shows }: Props) => ({
  shows,
  // Poster cards are narrow, so the list becomes a grid
  listClassName: useShowCardDesign() === 'poster' ? `${styles.list} ${styles.grid}` : styles.list,
});
