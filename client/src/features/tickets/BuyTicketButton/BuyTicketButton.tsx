import { Button } from '@/ui-kit/Button/Button';

import { usePresenter } from './logic/usePresenter';
import type { Props } from './types';

export const BuyTicketButton = (props: Props) => {
  const { isVisible, label, ariaLabel, handleClick } = usePresenter(props);

  return isVisible ? (
    <Button variant="primary" ariaLabel={ariaLabel} onClick={handleClick}>
      {label}
    </Button>
  ) : null;
};
