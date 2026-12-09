import type { SearchStatusType } from '../../SearchStatus/types';
import type { SearchStatusFlags } from '../../types';

// Which status screen to show instead of results, or null when results are shown
export const getSearchStatus = ({
  isIdle,
  isOffline,
  isError,
  isEmpty,
}: SearchStatusFlags): SearchStatusType | null => {
  if (isIdle) return 'idle';
  if (isOffline) return 'offline';
  if (isError) return 'error';
  if (isEmpty) return 'empty';

  return null;
};
