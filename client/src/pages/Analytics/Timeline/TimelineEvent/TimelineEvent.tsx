import { Badge } from '@/ui-kit/Badge/Badge';
import { Text } from '@/ui-kit/Text/Text';

import { usePresenter } from './logic/usePresenter';
import styles from './TimelineEvent.module.css';
import type { Props } from './types';

export const TimelineEvent = (props: Props) => {
  const { icon, time, title, details, badge } = usePresenter(props);

  return (
    <li className={styles.event}>
      <div className={styles.icon} aria-hidden="true">
        {icon}
      </div>
      <div className={styles.body}>
        <div className={styles.line}>
          <Text as="span" className={styles.title}>
            {title}
          </Text>
          {badge ? <Badge>{badge}</Badge> : null}
        </div>
        <Text as="span" variant="caption">
          {time}
        </Text>
        {details ? (
          <Text as="span" variant="caption">
            {details}
          </Text>
        ) : null}
      </div>
    </li>
  );
};
