import { Toasts } from '@/components/Toasts/Toasts';

import { AppHeader } from './AppHeader/AppHeader';
import { usePresenter } from './logic/usePresenter';

export const App = () => {
  const { page } = usePresenter();

  return (
    <>
      <AppHeader />
      {page}
      <Toasts />
    </>
  );
};
