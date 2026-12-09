import { MAX_GENRES, MAX_QUERY_LENGTH } from '../constants';
import type { ParsedShowsPageQuery } from '../types';
import { parseGenreList } from './parseGenreList';
import { parsePageNumber } from './parsePageNumber';

// Validates ?q=&genres=&page= and returns null when the request is malformed
export const parseShowsPageQuery = ({ q, genres, page }: Record<string, unknown>): ParsedShowsPageQuery | null => {
  const query = typeof q === 'string' ? q.trim() : '';
  const genreList = parseGenreList(genres);
  const pageNumber = parsePageNumber(page);

  if (query.length === 0 || query.length > MAX_QUERY_LENGTH) return null;
  if (genreList.length > MAX_GENRES) return null;
  if (pageNumber === null) return null;

  return { query, genres: genreList, page: pageNumber };
};
