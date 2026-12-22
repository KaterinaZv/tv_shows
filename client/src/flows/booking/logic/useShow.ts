import { useQuery } from '@tanstack/react-query';

import { SHOW_QUERY_KEY } from '../constants';
import { fetchShow } from './tasks/fetchShow';

export const useShow = (showId: string) =>
  useQuery({
    queryKey: [...SHOW_QUERY_KEY, showId],
    queryFn: ({ signal }) => fetchShow(showId, signal),
  });
