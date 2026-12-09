import { usePagination } from '@/shared/hooks/usePagination';
import { useSearchQuery } from '@/shared/hooks/useSearchQuery';
import { joinClassNames } from '@/shared/utils/joinClassNames';

import { EMPTY_SHOWS, NO_GENRES, SEARCH_DEBOUNCE_MS } from '../constants';
import styles from '../ShowsExplorer.module.css';
import { useGenreFilter } from './useGenreFilter';
import { useResetOnLogout } from './useResetOnLogout';
import { useShowsPage } from './useShowsPage';
import { getPageResetKey } from './utils/getPageResetKey';
import { getSearchFlags } from './utils/getSearchFlags';
import { getSearchStatus } from './utils/getSearchStatus';

export const usePresenter = () => {
  const { query, searchQuery, isTyping, setQuery } = useSearchQuery(SEARCH_DEBOUNCE_MS);
  // Genres belong to a specific query, the page — to a specific query and genre selection
  const { selectedGenres, toggleGenre, resetGenres } = useGenreFilter(searchQuery);
  const { page, setPage } = usePagination(getPageResetKey(searchQuery, selectedGenres));

  // Clearing the query is enough: genres and the page are reset by it
  useResetOnLogout(() => setQuery(''));
  const { data, error, isPending, isFetching, isError, isPlaceholderData, fetchStatus, refetch } = useShowsPage({
    query: searchQuery,
    genres: selectedGenres,
    page,
  });

  const total = data?.total ?? 0;
  const { isIdle, isOffline, isInitialLoading, hasResults, isErrorState, isEmpty } = getSearchFlags({
    searchQuery,
    total,
    isPending,
    isError,
    isPlaceholderData,
    isPaused: fetchStatus === 'paused',
  });
  const totalPages = data?.totalPages ?? 1;

  return {
    query,
    searchQuery,
    error,
    status: getSearchStatus({ isIdle, isOffline, isError: isErrorState, isEmpty }),
    genres: data?.genres ?? NO_GENRES,
    selectedGenres,
    totalCount: total,
    filteredCount: data?.filteredTotal ?? 0,
    pageShows: data?.items ?? EMPTY_SHOWS,
    currentPage: data?.page ?? page,
    totalPages,
    isInitialLoading,
    hasResults,
    isUpdating: isPlaceholderData,
    hasPagination: totalPages > 1,
    isSearching: isTyping || isFetching,
    resultsClassName: joinClassNames(styles.results, isPlaceholderData && styles.stale),
    handleQueryChange: setQuery,
    handleGenreToggle: toggleGenre,
    handleGenresReset: resetGenres,
    handlePageChange: setPage,
    handleRetry: () => void refetch(),
  };
};
