import { joinClassNames } from '../../utils/joinClassNames';
import styles from '../Text.module.css';
import type { Props } from '../types';

export const usePresenter = ({ children, as = 'p', variant = 'body', className, role }: Props) => ({
  children,
  role,
  Tag: as,
  className: joinClassNames(styles.text, styles[variant], className),
});
