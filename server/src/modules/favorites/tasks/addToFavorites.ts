import type { FavoriteChangeResponse } from '@tv-shows/shared/favorites';

import { favoritesStore } from '@/stores/favoritesStore';
import { fetchShow } from '@/tasks/fetchShow';

// Use case: the user stars a show. The server takes show data from TVmaze itself, the client sends only the id
export const addToFavorites = async (email: string, showId: number): Promise<FavoriteChangeResponse> => {
  const favorites = favoritesStore.get(email);

  if (!(showId in favorites)) {
    const show = await fetchShow(showId);

    favoritesStore.set(email, { ...favoritesStore.get(email), [showId]: { show, addedAt: Date.now() } });
  }

  return { showId, isFavorite: true, count: Object.keys(favoritesStore.get(email)).length };
};
