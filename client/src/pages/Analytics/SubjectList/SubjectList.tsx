import { Heading } from '@/ui-kit/Heading/Heading';
import { Text } from '@/ui-kit/Text/Text';

import { usePresenter } from './logic/usePresenter';
import { SubjectItem } from './SubjectItem/SubjectItem';
import styles from './SubjectList.module.css';
import type { Props } from './types';

export const SubjectList = (props: Props) => {
  const {
    usersTitle,
    hasUsers,
    noUsersText,
    userItems,
    anonymousTitle,
    hasAnonymous,
    noAnonymousText,
    allAnonymousItem,
    visitorItems,
    handleSelect,
  } = usePresenter(props);

  return (
    <nav className={styles.list}>
      <section className={styles.group}>
        <Heading level={2} className={styles.title}>
          {usersTitle}
        </Heading>
        {hasUsers ? null : <Text variant="muted">{noUsersText}</Text>}
        <ul className={styles.items}>
          {userItems.map((item) => (
            <li key={item.key}>
              <SubjectItem item={item} onSelect={handleSelect} />
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.group}>
        <Heading level={2} className={styles.title}>
          {anonymousTitle}
        </Heading>
        {hasAnonymous ? (
          <ul className={styles.items}>
            <li>
              <SubjectItem item={allAnonymousItem} onSelect={handleSelect} />
            </li>
            {visitorItems.map((item) => (
              <li key={item.key} className={styles.nested}>
                <SubjectItem item={item} onSelect={handleSelect} />
              </li>
            ))}
          </ul>
        ) : (
          <Text variant="muted">{noAnonymousText}</Text>
        )}
      </section>
    </nav>
  );
};
