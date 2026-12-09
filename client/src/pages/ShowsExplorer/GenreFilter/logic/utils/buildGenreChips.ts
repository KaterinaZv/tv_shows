import { ALL_GENRES_VALUE } from '../../constants';
import type { GenreChip } from '../../types';

// "All genres" first (active when nothing is selected), then one chip per genre
export const buildGenreChips = (genres: string[], selectedGenres: string[], allGenresLabel: string): GenreChip[] => [
  { value: ALL_GENRES_VALUE, label: allGenresLabel, isActive: selectedGenres.length === 0 },
  ...genres.map((genre) => ({ value: genre, label: genre, isActive: selectedGenres.includes(genre) })),
];
