import type { ShowData } from '@tv-shows/shared/shows';

// OR logic: the show has at least one of the genres
export const hasAnyGenre = (show: ShowData, genres: string[]) => show.genres.some((genre) => genres.includes(genre));
