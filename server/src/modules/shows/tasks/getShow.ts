import type { Show } from '@tv-shows/shared/shows';

import { NotFoundError } from '@/shared/errors';
import { fetchShow } from '@/tasks/fetchShow';
import { markFavorites } from '@/tasks/markFavorites';

// Use case: the client opens a screen about one show by its link (e.g. ticket booking)
export const getShow = async (showId: number, userEmail: string | null): Promise<Show> => {
  const [show] = markFavorites(userEmail, [await fetchShow(showId)]);

  if (!show) throw new NotFoundError('Show not found');

  return show;
};
