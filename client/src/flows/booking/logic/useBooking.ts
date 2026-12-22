import { useNavigate, useParams, useSearchParams } from 'react-router';

import type { BookingChoice, BookingStep } from '../types';
import { useCinemas } from './useCinemas';
import { useShow } from './useShow';
import { buildStepUrl } from './utils/buildStepUrl';
import { getSelection } from './utils/getSelection';

// State of the flow, the same for every screen: data comes from the React Query cache, the choice — from the URL
export const useBooking = () => {
  const navigate = useNavigate();
  const { showId = '' } = useParams();
  const [searchParams] = useSearchParams();
  const showQuery = useShow(showId);
  const cinemasQuery = useCinemas();
  const cinemas = cinemasQuery.data ?? [];
  const selection = getSelection(cinemas, searchParams);
  const choice: BookingChoice = {
    cinemaId: selection.cinema?.id,
    sessionId: selection.session?.id,
    seat: selection.seat ?? undefined,
  };

  return {
    show: showQuery.data,
    cinemas,
    selection,
    choice,
    isLoading: showQuery.isPending || cinemasQuery.isPending,
    isError: showQuery.isError || cinemasQuery.isError,
    goToStep: (step: BookingStep, nextChoice: BookingChoice, options?: { replace: boolean }) =>
      void navigate(buildStepUrl(showId, step, nextChoice), options),
  };
};
