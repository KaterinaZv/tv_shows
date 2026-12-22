import { useTranslation } from 'react-i18next';

import { joinClassNames } from '@/shared/utils/joinClassNames';

import styles from '../SeatButton.module.css';
import type { Props } from '../types';

export const usePresenter = ({ seat, onSelect }: Props) => {
  const { t } = useTranslation();
  const { row, number, isTaken, isSelected } = seat;

  return {
    label: number,
    ariaLabel: t(isTaken ? 'booking.seat.taken' : 'tickets.seat', { row, number }),
    className: joinClassNames(styles.seat, isSelected && styles.selected),
    isTaken,
    isSelected,
    handleClick: () => onSelect({ row, number }),
  };
};
