import { Button } from '@/ui-kit/Button/Button';
import { Heading } from '@/ui-kit/Heading/Heading';
import { Input } from '@/ui-kit/Input/Input';
import { Text } from '@/ui-kit/Text/Text';

import styles from './AccessForm.module.css';
import { usePresenter } from './logic/usePresenter';
import type { Props } from './types';

export const AccessForm = (props: Props) => {
  const {
    title,
    text,
    key,
    keyLabel,
    submitLabel,
    isSubmitDisabled,
    errorText,
    handleKeyChange,
    handleKeyDown,
    handleSubmit,
  } = usePresenter(props);

  return (
    <section className={styles.card}>
      <Heading level={2}>{title}</Heading>
      <Text variant="muted">{text}</Text>
      <Input
        value={key}
        ariaLabel={keyLabel}
        placeholder={keyLabel}
        onChange={handleKeyChange}
        onKeyDown={handleKeyDown}
      />
      {errorText ? (
        <Text className={styles.error} role="alert">
          {errorText}
        </Text>
      ) : null}
      <Button variant="primary" isDisabled={isSubmitDisabled} onClick={handleSubmit}>
        {submitLabel}
      </Button>
    </section>
  );
};
