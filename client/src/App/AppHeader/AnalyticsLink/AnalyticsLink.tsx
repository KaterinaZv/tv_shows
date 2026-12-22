import { Button } from '@/ui-kit/Button/Button';
import { Text } from '@/ui-kit/Text/Text';

import styles from './AnalyticsLink.module.css';
import { usePresenter } from './logic/usePresenter';

export const AnalyticsLink = () => {
  const { icon, label, handleClick } = usePresenter();

  return (
    <Button ariaLabel={label} onClick={handleClick}>
      <Text as="span">{icon}</Text>
      <Text as="span" className={styles.label}>
        {label}
      </Text>
    </Button>
  );
};
