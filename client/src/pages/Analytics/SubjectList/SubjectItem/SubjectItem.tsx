import { Button } from '@/ui-kit/Button/Button';
import { Text } from '@/ui-kit/Text/Text';

import { usePresenter } from './logic/usePresenter';
import styles from './SubjectItem.module.css';
import type { Props } from './types';

export const SubjectItem = (props: Props) => {
  const { title, meta, hint, isSelected, className, handleClick } = usePresenter(props);

  return (
    <Button variant="ghost" className={className} isPressed={isSelected} onClick={handleClick}>
      <Text as="span" className={styles.title}>
        {title}
      </Text>
      <Text as="span" variant="caption">
        {meta}
      </Text>
      {hint ? (
        <Text as="span" variant="caption" className={styles.hint}>
          {hint}
        </Text>
      ) : null}
    </Button>
  );
};
