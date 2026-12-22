import { useQuery } from '@tanstack/react-query';

import { TICKETS_QUERY_KEY } from '@/shared/constants/queryKeys';

import { fetchTickets } from './tasks/fetchTickets';

export const useTickets = (isEnabled: boolean) =>
  useQuery({
    queryKey: TICKETS_QUERY_KEY,
    queryFn: ({ signal }) => fetchTickets(signal),
    enabled: isEnabled,
  });
