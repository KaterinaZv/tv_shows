import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate, useOutlet } from 'react-router';

import { ROUTES } from '@/routes/paths';
import { useRequireAuth } from '@/shared/hooks/useRequireAuth';

import { BOOKING_STEPS } from '../../constants';
import { useBooking } from '../../logic/useBooking';
import { useStepGuard } from './useStepGuard';
import { buildStepItems } from './utils/buildStepItems';
import { getCurrentStep } from './utils/getCurrentStep';

// Frame of the flow: the show, progress and Back stay, the screen inside changes with the URL
export const usePresenter = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const outlet = useOutlet();
  const currentStep = getCurrentStep(pathname);
  const previousStep = BOOKING_STEPS[BOOKING_STEPS.indexOf(currentStep) - 1];
  const { show, choice, isLoading, isError, goToStep } = useBooking();
  const { canShowStep } = useStepGuard(currentStep);

  useRequireAuth();

  return {
    title: show?.name ?? '',
    subtitle: t('booking.title'),
    stepsLabel: t('booking.stepsLabel'),
    steps: buildStepItems(currentStep, t),
    screen: canShowStep ? outlet : null,
    isLoading: isLoading && !isError,
    loadingLabel: t('common.loading'),
    errorText: isError ? t('booking.loadError') : null,
    backLabel: t(previousStep ? 'booking.back' : 'auth.back'),
    handleBack: () => (previousStep ? goToStep(previousStep, choice) : void navigate(ROUTES.home)),
  };
};
