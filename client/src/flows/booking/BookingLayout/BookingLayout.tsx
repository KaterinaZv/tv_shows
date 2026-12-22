import { Button } from '@/ui-kit/Button/Button';
import { Heading } from '@/ui-kit/Heading/Heading';
import { Spinner } from '@/ui-kit/Spinner/Spinner';
import { Text } from '@/ui-kit/Text/Text';

import styles from './BookingLayout.module.css';
import { usePresenter } from './logic/usePresenter';

export const BookingLayout = () => {
  const { title, subtitle, stepsLabel, steps, screen, isLoading, loadingLabel, errorText, backLabel, handleBack } =
    usePresenter();

  return (
    <main className={styles.page}>
      <div>
        <Button variant="ghost" className={styles.back} onClick={handleBack}>
          {backLabel}
        </Button>
      </div>
      <div className={styles.header}>
        <Text variant="muted">{subtitle}</Text>
        <Heading level={1} className={styles.title}>
          {title}
        </Heading>
      </div>
      <ol className={styles.steps} aria-label={stepsLabel}>
        {steps.map((step) => (
          <li key={step.id} className={step.className} aria-current={step.ariaCurrent}>
            {step.label}
          </li>
        ))}
      </ol>
      {isLoading ? <Spinner label={loadingLabel} /> : null}
      {errorText ? <Text role="alert">{errorText}</Text> : null}
      {screen}
    </main>
  );
};
