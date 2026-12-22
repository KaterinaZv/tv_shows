import { joinClassNames } from '@/shared/utils/joinClassNames';

import styles from '../CinemaOption.module.css';
import type { Props } from '../types';

export const usePresenter = ({ cinema, selectedId, onSelect }: Props) => {
  const isSelected = cinema.id === selectedId;

  return {
    name: cinema.name,
    address: cinema.address,
    isSelected,
    className: joinClassNames(styles.option, isSelected && styles.selected),
    handleClick: () => onSelect(cinema.id),
  };
};
