import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router';

import { ROUTES } from '@/shared/constants/routes';

// Opens the analytics page; on that page the same button leads back to the search
export const usePresenter = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isOnAnalytics = pathname === ROUTES.analytics;

  return {
    icon: isOnAnalytics ? '←' : '📊',
    label: t(isOnAnalytics ? 'header.backToSearch' : 'header.analytics'),
    handleClick: () => void navigate(isOnAnalytics ? ROUTES.home : ROUTES.analytics),
  };
};
