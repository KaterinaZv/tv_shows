import type { TFunction } from 'i18next';

import { joinClassNames } from '@/shared/utils/joinClassNames';

import { BOOKING_STEPS } from '../../../constants';
import type { BookingStep } from '../../../types';
import styles from '../../BookingLayout.module.css';
import type { StepItem } from '../../types';

export const buildStepItems = (currentStep: BookingStep, t: TFunction): StepItem[] => {
  const currentIndex = BOOKING_STEPS.indexOf(currentStep);

  return BOOKING_STEPS.map((step, index) => ({
    id: step,
    label: t(`booking.steps.${step}`),
    className: joinClassNames(
      styles.step,
      index < currentIndex && styles.stepDone,
      index === currentIndex && styles.stepCurrent,
    ),
    ariaCurrent: index === currentIndex ? 'step' : undefined,
  }));
};
