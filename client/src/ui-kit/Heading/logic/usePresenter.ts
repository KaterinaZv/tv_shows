import { joinClassNames } from '../../utils/joinClassNames';
import { HEADING_TAGS } from '../constants';
import styles from '../Heading.module.css';
import type { Props } from '../types';

export const usePresenter = ({ children, level, className }: Props) => ({
  children,
  Tag: HEADING_TAGS[level],
  className: joinClassNames(styles.heading, styles[`level${level}`], className),
});
