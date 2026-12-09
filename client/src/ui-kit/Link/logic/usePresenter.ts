import { joinClassNames } from '../../utils/joinClassNames';
import styles from '../Link.module.css';
import type { Props } from '../types';

export const usePresenter = ({ children, href, isExternal = false, className, onClick }: Props) => ({
  children,
  href,
  target: isExternal ? '_blank' : undefined,
  rel: isExternal ? 'noreferrer' : undefined,
  className: joinClassNames(styles.link, className),
  handleClick: onClick,
});
