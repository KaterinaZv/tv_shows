import { joinClassNames } from '../../utils/joinClassNames';
import styles from '../Chip.module.css';
import type { Props } from '../types';

export const usePresenter = ({ label, value, isActive, onSelect }: Props) => ({
  label,
  isActive,
  className: joinClassNames(styles.chip, isActive && styles.active),
  handleClick: () => onSelect(value),
});
