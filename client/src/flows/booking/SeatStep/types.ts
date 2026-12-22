export type SeatOption = {
  row: number;
  number: number;
  isTaken: boolean;
  isSelected: boolean;
};

export type SeatRow = {
  row: number;
  seats: SeatOption[];
};
