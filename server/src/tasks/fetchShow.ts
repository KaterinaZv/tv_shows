import { HttpRequestError, NotFoundError } from '@/shared/errors';
import type { TvmazeShow } from '@/shared/types/tvmaze';

import { fetchTvmaze } from './fetchTvmaze';
import { mapTvmazeShow } from './mapTvmazeShow';

// One show by id; an unknown id is a domain error, not a failure of TVmaze
export const fetchShow = async (showId: number) => {
  try {
    return mapTvmazeShow(await fetchTvmaze<TvmazeShow>(`/shows/${showId}`));
  } catch (error) {
    if (error instanceof HttpRequestError && error.status === 404) throw new NotFoundError('Show not found');

    throw error;
  }
};
