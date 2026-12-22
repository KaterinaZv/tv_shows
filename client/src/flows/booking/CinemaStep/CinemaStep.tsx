import { Heading } from '@/ui-kit/Heading/Heading';

import { CinemaOption } from './CinemaOption/CinemaOption';
import styles from './CinemaStep.module.css';
import { usePresenter } from './logic/usePresenter';

export const CinemaStep = () => {
  const { title, cinemas, selectedId, handleSelect } = usePresenter();

  return (
    <section className={styles.step}>
      <Heading level={2}>{title}</Heading>
      <ul className={styles.list}>
        {cinemas.map((cinema) => (
          <li key={cinema.id}>
            <CinemaOption cinema={cinema} selectedId={selectedId} onSelect={handleSelect} />
          </li>
        ))}
      </ul>
    </section>
  );
};
