import { useQuery } from '@tanstack/react-query';

import { useCurrentUser } from '@/shared/hooks/useCurrentUser';

import { CINEMAS_QUERY_KEY } from '../constants';
import { fetchCinemas } from './tasks/fetchCinemas';

export const useCinemas = () => {
  const { isAuthenticated } = useCurrentUser();

  return useQuery({
    queryKey: CINEMAS_QUERY_KEY,
    queryFn: ({ signal }) => fetchCinemas(signal),
    enabled: isAuthenticated,
  });
};
