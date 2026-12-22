import { Badge } from '@/ui-kit/Badge/Badge';
import { Heading } from '@/ui-kit/Heading/Heading';
import { Image } from '@/ui-kit/Image/Image';
import { Text } from '@/ui-kit/Text/Text';

import { usePresenter } from './logic/usePresenter';
import styles from './TicketCard.module.css';
import type { Props } from './types';

export const TicketCard = (props: Props) => {
  const { title, posterUrl, posterAlt, dateTime, place, seat } = usePresenter(props);

  return (
    <article className={styles.card}>
      {posterUrl ? <Image className={styles.poster} src={posterUrl} alt={posterAlt} /> : null}
      <div className={styles.body}>
        <Heading level={2}>{title}</Heading>
        <Text>{dateTime}</Text>
        <Text variant="muted">{place}</Text>
        <Badge>{seat}</Badge>
      </div>
    </article>
  );
};
