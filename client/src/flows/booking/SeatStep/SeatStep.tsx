import { Button } from '@/ui-kit/Button/Button';
import { Heading } from '@/ui-kit/Heading/Heading';
import { Text } from '@/ui-kit/Text/Text';

import { usePresenter } from './logic/usePresenter';
import { SeatButton } from './SeatButton/SeatButton';
import styles from './SeatStep.module.css';

export const SeatStep = () => {
  const { title, screenLabel, rows, selectedText, nextLabel, isNextDisabled, handleSelect, handleNext } =
    usePresenter();

  return (
    <section className={styles.step}>
      <Heading level={2}>{title}</Heading>
      <div className={styles.hall}>
        <Text variant="caption" className={styles.screen}>
          {screenLabel}
        </Text>
        {rows.map(({ row, seats }) => (
          <div key={row} className={styles.row}>
            <Text as="span" variant="caption" className={styles.rowNumber}>
              {row}
            </Text>
            {seats.map((seat) => (
              <SeatButton key={seat.number} seat={seat} onSelect={handleSelect} />
            ))}
          </div>
        ))}
      </div>
      <div className={styles.footer}>
        <Text>{selectedText}</Text>
        <Button variant="primary" isDisabled={isNextDisabled} onClick={handleNext}>
          {nextLabel}
        </Button>
      </div>
    </section>
  );
};
