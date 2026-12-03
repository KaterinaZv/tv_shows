import { useRoutes } from 'react-router';

import { APP_ROUTES } from '../constants';
import { useFeatureFlagsLiveUpdates } from './useFeatureFlagsLiveUpdates';

// Router: picks the page for the current URL; the header and toasts stay on every page
export const usePresenter = () => {
  useFeatureFlagsLiveUpdates();

  return {
    page: useRoutes(APP_ROUTES),
  };
};
