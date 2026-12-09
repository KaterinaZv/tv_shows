// joinClassNames(styles.card, isActive && styles.active) → "card active" or "card"
export const joinClassNames = (...classNames: (string | false | null | undefined)[]) =>
  classNames.filter(Boolean).join(' ');
