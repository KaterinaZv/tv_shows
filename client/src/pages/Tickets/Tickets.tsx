import { Button } from '@/ui-kit/Button/Button';
import { Heading } from '@/ui-kit/Heading/Heading';
import { Spinner } from '@/ui-kit/Spinner/Spinner';
import { Text } from '@/ui-kit/Text/Text';

import { usePresenter } from './logic/usePresenter';
import { TicketCard } from './TicketCard/TicketCard';
import styles from './Tickets.module.css';

export const Tickets = () => {
  const {
    title,
    subtitle,
    tickets,
    isLoading,
    loadingLabel,
    isEmpty,
    emptyText,
    isError,
    errorText,
    backLabel,
    handleBack,
  } = usePresenter();

  return (
    <main className={styles.page}>
      <div>
        <Button variant="ghost" className={styles.back} onClick={handleBack}>
          {backLabel}
        </Button>
      </div>
      <div className={styles.header}>
        <Heading level={1} className={styles.title}>
          {title}
        </Heading>
        <Text variant="muted">{subtitle}</Text>
      </div>
      {isLoading ? <Spinner label={loadingLabel} /> : null}
      {isEmpty ? <Text>{emptyText}</Text> : null}
      {isError ? <Text role="alert">{errorText}</Text> : null}
      <ul className={styles.list}>
        {tickets.map((ticket) => (
          <li key={ticket.id}>
            <TicketCard ticket={ticket} />
          </li>
        ))}
      </ul>
    </main>
  );
};
