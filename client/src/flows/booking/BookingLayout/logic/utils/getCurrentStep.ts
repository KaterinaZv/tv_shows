import { BOOKING_STEPS } from '../../../constants';

// "/booking/139/seat" → "seat", "/booking/139" → "cinema" (the first screen)
export const getCurrentStep = (pathname: string) =>
  BOOKING_STEPS.find((step) => pathname.endsWith(`/${step}`)) ?? BOOKING_STEPS[0];
