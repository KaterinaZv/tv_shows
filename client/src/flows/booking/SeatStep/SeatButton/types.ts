import type { Seat } from '@tv-shows/shared/tickets';

import type { SeatOption } from '../types';

export type Props = {
  seat: SeatOption;
  onSelect: (seat: Seat) => void;
};
