// ui-kit is self-contained and does not import the app's shared/, so it keeps its own copy (ARCHITECTURE.md, rule 5)
export const joinClassNames = (...classNames: (string | false | null | undefined)[]) =>
  classNames.filter(Boolean).join(' ');
