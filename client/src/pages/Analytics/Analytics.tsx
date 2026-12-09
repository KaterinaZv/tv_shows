import { Heading } from '@/ui-kit/Heading/Heading';
import { Spinner } from '@/ui-kit/Spinner/Spinner';
import { Text } from '@/ui-kit/Text/Text';

import { AccessForm } from './AccessForm/AccessForm';
import styles from './Analytics.module.css';
import { usePresenter } from './logic/usePresenter';
import { SubjectList } from './SubjectList/SubjectList';
import { Timeline } from './Timeline/Timeline';

export const Analytics = () => {
  const {
    title,
    subtitle,
    loadingLabel,
    isLoading,
    isAccessDenied,
    isKeyRejected,
    isError,
    errorText,
    hasData,
    isEmpty,
    emptyText,
    users,
    anonymous,
    subject,
    adminKey,
    handleKeySubmit,
    handleSubjectSelect,
  } = usePresenter();

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Heading level={1}>{title}</Heading>
        <Text variant="muted">{subtitle}</Text>
      </header>

      {isAccessDenied ? <AccessForm isRejected={isKeyRejected} onSubmit={handleKeySubmit} /> : null}
      {isLoading ? <Spinner label={loadingLabel} /> : null}
      {isError ? <Text variant="muted">{errorText}</Text> : null}
      {isEmpty ? <Text variant="muted">{emptyText}</Text> : null}

      {hasData ? (
        <div className={styles.layout}>
          <SubjectList users={users} anonymous={anonymous} selected={subject} onSelect={handleSubjectSelect} />
          <Timeline subject={subject} adminKey={adminKey} />
        </div>
      ) : null}
    </main>
  );
};
