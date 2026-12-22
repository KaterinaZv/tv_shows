import { Button } from '@/ui-kit/Button/Button';
import { Text } from '@/ui-kit/Text/Text';

import { usePresenter } from './logic/usePresenter';
import styles from './TicketsLink.module.css';

export const TicketsLink = () => {
  const { isVisible, icon, label, ariaCurrent, handleClick } = usePresenter();

  return isVisible ? (
    <Button ariaLabel={label} ariaCurrent={ariaCurrent} onClick={handleClick}>
      <Text as="span">{icon}</Text>
      <Text as="span" className={styles.label}>
        {label}
      </Text>
    </Button>
  ) : null;
};
