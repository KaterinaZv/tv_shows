import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { TicketsResponse } from '@tv-shows/shared/tickets';

import { TICKETS_QUERY_KEY } from '@/shared/constants/queryKeys';

import { addTicketToList } from './tasks/addTicketToList';
import { buyTicket } from './tasks/buyTicket';

export const useBuyTicket = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: buyTicket,
    // The response is the new ticket: put it into the list instead of refetching
    onSuccess: (ticket) =>
      queryClient.setQueryData<TicketsResponse>(
        TICKETS_QUERY_KEY,
        (tickets) => tickets && addTicketToList(tickets, ticket),
      ),
  });
};
