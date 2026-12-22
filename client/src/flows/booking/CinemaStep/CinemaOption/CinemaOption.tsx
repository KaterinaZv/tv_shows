import { Button } from '@/ui-kit/Button/Button';
import { Text } from '@/ui-kit/Text/Text';

import styles from './CinemaOption.module.css';
import { usePresenter } from './logic/usePresenter';
import type { Props } from './types';

export const CinemaOption = (props: Props) => {
  const { name, address, isSelected, className, handleClick } = usePresenter(props);

  return (
    <Button className={className} isPressed={isSelected} onClick={handleClick}>
      <Text as="span" className={styles.name}>
        {name}
      </Text>
      <Text as="span" variant="muted">
        {address}
      </Text>
    </Button>
  );
};
