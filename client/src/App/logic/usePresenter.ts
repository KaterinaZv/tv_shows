import { useRoutes } from 'react-router';

import { APP_ROUTES } from '@/routes/routes';

import { useAnalytics } from './useAnalytics';
import { useFeatureFlagExposure } from './useFeatureFlagExposure';
import { useFeatureFlagsLiveUpdates } from './useFeatureFlagsLiveUpdates';
import { usePageViewTracking } from './usePageViewTracking';

// Router: picks the page for the current URL; the header and toasts stay on every page
export const usePresenter = () => {
  useFeatureFlagsLiveUpdates();
  useAnalytics();
  usePageViewTracking();
  useFeatureFlagExposure();

  return {
    page: useRoutes(APP_ROUTES),
  };
};
