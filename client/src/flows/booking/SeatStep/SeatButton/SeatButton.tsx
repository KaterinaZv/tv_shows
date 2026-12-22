import { Button } from '@/ui-kit/Button/Button';

import { usePresenter } from './logic/usePresenter';
import type { Props } from './types';

export const SeatButton = (props: Props) => {
  const { label, ariaLabel, className, isTaken, isSelected, handleClick } = usePresenter(props);

  return (
    <Button
      className={className}
      ariaLabel={ariaLabel}
      isPressed={isSelected}
      isDisabled={isTaken}
      onClick={handleClick}
    >
      {label}
    </Button>
  );
};
