import { joinClassNames } from '../../utils/joinClassNames';
import styles from '../Image.module.css';
import type { Props } from '../types';

export const usePresenter = ({ src, alt, isLazy = true, className }: Props) => ({
  src,
  alt,
  loading: isLazy ? ('lazy' as const) : ('eager' as const),
  className: joinClassNames(styles.image, className),
});
