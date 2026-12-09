import type { SearchFlags, SearchFlagsParams } from '../../types';

// What the search area is busy with right now: one flag is true at a time, except hasResults during an update
export const getSearchFlags = ({
  searchQuery,
  total,
  isPending,
  isError,
  isPlaceholderData,
  isPaused,
}: SearchFlagsParams): SearchFlags => {
  const isIdle = searchQuery.length === 0;
  // React Query pauses requests while the browser is offline and resumes them automatically
  const isOffline = !isIdle && isPaused;
  // Empty previous results are not shown as "nothing found" while the new query is loading
  const isInitialLoading = !isIdle && !isOffline && (isPending || (isPlaceholderData && total === 0));
  const hasResults = !isIdle && !isOffline && !isInitialLoading && total > 0;
  const isErrorState = !isIdle && isError && !hasResults;
  const isEmpty = !isIdle && !isOffline && !isInitialLoading && !isErrorState && total === 0;

  return { isIdle, isOffline, isInitialLoading, hasResults, isErrorState, isEmpty };
};
