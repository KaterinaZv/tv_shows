import { Button } from '@/ui-kit/Button/Button';
import { Heading } from '@/ui-kit/Heading/Heading';

import { usePresenter } from './logic/usePresenter';
import styles from './SummaryStep.module.css';

export const SummaryStep = () => {
  const { title, rows, confirmLabel, isConfirmDisabled, handleConfirm } = usePresenter();

  return (
    <section className={styles.step}>
      <Heading level={2}>{title}</Heading>
      <dl className={styles.card}>
        {rows.map(({ id, label, value }) => (
          <div key={id}>
            <dt className={styles.label}>{label}</dt>
            <dd className={styles.value}>{value}</dd>
          </div>
        ))}
      </dl>
      <Button variant="primary" isDisabled={isConfirmDisabled} onClick={handleConfirm}>
        {confirmLabel}
      </Button>
    </section>
  );
};
