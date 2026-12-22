import { useEffect } from 'react';

import { BOOKING_STEPS } from '../../constants';
import { useBooking } from '../../logic/useBooking';
import type { BookingStep } from '../../types';
import { getFirstIncompleteStep } from './utils/getFirstIncompleteStep';

// A link to a later screen without the earlier choices (or with outdated ones) leads to the first screen to fill in
export const useStepGuard = (currentStep: BookingStep) => {
  const { selection, choice, isLoading, isError, goToStep } = useBooking();
  const allowedStep = getFirstIncompleteStep(selection);
  const isReady = !isLoading && !isError;
  const isAllowed = BOOKING_STEPS.indexOf(currentStep) <= BOOKING_STEPS.indexOf(allowedStep);

  useEffect(() => {
    if (isReady && !isAllowed) goToStep(allowedStep, choice, { replace: true });
  });

  return { canShowStep: isReady && isAllowed };
};
