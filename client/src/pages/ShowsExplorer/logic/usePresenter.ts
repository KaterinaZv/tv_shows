import { usePagination } from '@/shared/hooks/usePagination';
import { useSearchQuery } from '@/shared/hooks/useSearchQuery';
import { joinClassNames } from '@/shared/utils/joinClassNames';
import { trackEvent } from '@/tasks/trackEvent';

import { EMPTY_SHOWS, NO_GENRES, SEARCH_DEBOUNCE_MS } from '../constants';
import styles from '../ShowsExplorer.module.css';
import { useGenreFilter } from './useGenreFilter';
import { useResetOnLogout } from './useResetOnLogout';
import { useSearchTracking } from './useSearchTracking';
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

  useSearchTracking({ searchQuery, data, error, isPlaceholderData });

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
  const currentPage = data?.page ?? page;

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
    currentPage,
    totalPages,
    isInitialLoading,
    hasResults,
    isUpdating: isPlaceholderData,
    hasPagination: totalPages > 1,
    isSearching: isTyping || isFetching,
    resultsClassName: joinClassNames(styles.results, isPlaceholderData && styles.stale),
    handleQueryChange: (value: string) => {
      if (!value.trim() && searchQuery) trackEvent({ name: 'search_cleared', params: { previousQuery: searchQuery } });

      setQuery(value);
    },
    handleGenreToggle: (genre: string) => {
      trackEvent({
        name: 'genre_toggled',
        params: { query: searchQuery, genre, isSelected: !selectedGenres.includes(genre) },
      });
      toggleGenre(genre);
    },
    handleGenresReset: () => {
      if (selectedGenres.length > 0) {
        trackEvent({ name: 'genres_reset', params: { query: searchQuery, previousGenres: selectedGenres } });
      }

      resetGenres();
    },
    handlePageChange: (nextPage: number) => {
      trackEvent({ name: 'page_changed', params: { query: searchQuery, from: currentPage, to: nextPage } });
      setPage(nextPage);
    },
    handleRetry: () => {
      trackEvent({ name: 'search_retried', params: { query: searchQuery } });
      void refetch();
    },
  };
};
