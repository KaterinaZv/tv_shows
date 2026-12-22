import type { Cinema } from '@tv-shows/shared/tickets';

export type Props = {
  cinema: Cinema;
  selectedId?: string;
  onSelect: (cinemaId: string) => void;
};
