import { usePresenter } from './logic/usePresenter';
import type { Props } from './types';

export const Link = (props: Props) => {
  const { children, href, target, rel, className, handleClick } = usePresenter(props);

  return (
    <a className={className} href={href} target={target} rel={rel} onClick={handleClick}>
      {children}
    </a>
  );
};
