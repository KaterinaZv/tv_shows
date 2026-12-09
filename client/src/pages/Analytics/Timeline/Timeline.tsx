import { Heading } from '@/ui-kit/Heading/Heading';
import { Spinner } from '@/ui-kit/Spinner/Spinner';
import { Text } from '@/ui-kit/Text/Text';

import { usePresenter } from './logic/usePresenter';
import styles from './Timeline.module.css';
import { TimelineEvent } from './TimelineEvent/TimelineEvent';
import type { Props } from './types';

export const Timeline = (props: Props) => {
  const {
    hasSubject,
    placeholderText,
    title,
    context,
    loadingLabel,
    isLoading,
    isError,
    errorText,
    isEmpty,
    emptyText,
    sessionsClassName,
    sessions,
  } = usePresenter(props);

  return (
    <section className={styles.timeline} aria-live="polite">
      {hasSubject ? (
        <Heading level={2} className={styles.title}>
          {title}
        </Heading>
      ) : (
        <Text variant="muted">{placeholderText}</Text>
      )}
      {isLoading ? <Spinner label={loadingLabel} /> : null}
      {isError ? <Text variant="muted">{errorText}</Text> : null}
      {isEmpty ? <Text variant="muted">{emptyText}</Text> : null}

      <div className={sessionsClassName}>
        {sessions.map((session) => (
          <section key={session.key} className={styles.session}>
            <header className={styles.sessionHeader}>
              <Heading level={3} className={styles.sessionTitle}>
                {session.title}
              </Heading>
              <Text as="span" variant="caption">
                {session.meta}
              </Text>
            </header>
            <ol className={styles.events}>
              {session.events.map((event) => (
                <TimelineEvent key={event.id} event={event} context={context} />
              ))}
            </ol>
          </section>
        ))}
      </div>
    </section>
  );
};
