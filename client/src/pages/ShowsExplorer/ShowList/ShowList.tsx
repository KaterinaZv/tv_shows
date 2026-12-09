import { ShowCard } from '@/components/ShowCard/ShowCard';

import { usePresenter } from './logic/usePresenter';
import styles from './ShowList.module.css';
import type { Props } from './types';

export const ShowList = (props: Props) => {
  const { shows, listClassName } = usePresenter(props);

  return (
    <ul className={listClassName}>
      {shows.map((show) => (
        <li key={show.id} className={styles.item}>
          <ShowCard show={show} source="search" />
        </li>
      ))}
    </ul>
  );
};
