import { Chip } from '@/ui-kit/Chip/Chip';
import { Heading } from '@/ui-kit/Heading/Heading';

import { usePresenter } from './logic/usePresenter';
import styles from './SessionStep.module.css';

export const SessionStep = () => {
  const { title, days, handleSelect } = usePresenter();

  return (
    <section className={styles.step}>
      <Heading level={2}>{title}</Heading>
      {days.map(({ day, sessions }) => (
        <div key={day} className={styles.day}>
          <Heading level={3}>{day}</Heading>
          <div className={styles.sessions}>
            {sessions.map(({ id, time, isSelected }) => (
              <Chip key={id} label={time} value={id} isActive={isSelected} onSelect={handleSelect} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};
