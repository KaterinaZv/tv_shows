import type { Seat } from '@tv-shows/shared/tickets';

// "3-7" from the URL → row 3, seat 7; null for anything else
export const parseSeat = (value: string | null): Seat | null => {
  const [, row, number] = value?.match(/^(\d+)-(\d+)$/) ?? [];

  return row && number ? { row: Number(row), number: Number(number) } : null;
};
