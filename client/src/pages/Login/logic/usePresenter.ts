import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router';

import { ROUTES } from '@/routes/paths';
import { useCurrentUser } from '@/shared/hooks/useCurrentUser';
import { showToast } from '@/tasks/showToast';
import { trackEvent } from '@/tasks/trackEvent';

import { useLogin } from './useLogin';
import { getLoginErrorText } from './utils/getLoginErrorText';
import { getLoginFailureReason } from './utils/getLoginFailureReason';
import { getReturnPath } from './utils/getReturnPath';
import { isValidEmail } from './utils/isValidEmail';

export const usePresenter = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const returnPath = getReturnPath(useLocation().state);
  const [email, setEmail] = useState('');
  // The hint appears only after an attempt to submit, not while the user is still typing
  const [isHintVisible, setIsHintVisible] = useState(false);
  const { isAuthenticated } = useCurrentUser();
  const { mutate, isPending, error } = useLogin();
  const trimmedEmail = email.trim();
  const isEmailValid = isValidEmail(trimmedEmail);

  // A logged-in user has nothing to do here
  useEffect(() => {
    if (isAuthenticated) void navigate(returnPath, { replace: true });
  }, [isAuthenticated, navigate, returnPath]);

  const handleSubmit = () => {
    if (isPending) return;

    if (!isEmailValid) {
      if (trimmedEmail) trackEvent({ name: 'login_failed', params: { reason: 'invalid_email' } });

      setIsHintVisible(trimmedEmail.length > 0);

      return;
    }

    mutate(trimmedEmail, {
      onSuccess: (user) => {
        trackEvent({ name: 'login_succeeded', params: {} });
        showToast(t('auth.welcome', { email: user.email }));
      },
      onError: (loginError) =>
        trackEvent({ name: 'login_failed', params: { reason: getLoginFailureReason(loginError) } }),
    });
  };

  return {
    title: t('auth.title'),
    subtitle: t('auth.subtitle'),
    email,
    emailLabel: t('auth.emailLabel'),
    emailPlaceholder: t('auth.emailPlaceholder'),
    submitLabel: t(isPending ? 'auth.submitting' : 'auth.submit'),
    backLabel: t('auth.back'),
    // Disabled until the email looks valid: an obviously wrong one never reaches the server
    isSubmitDisabled: isPending || !isEmailValid,
    errorText: getLoginErrorText({ isHintVisible, error }, t),
    handleEmailChange: (value: string) => {
      setEmail(value);
      setIsHintVisible(false);
    },
    handleKeyDown: (key: string) => {
      if (key === 'Enter') handleSubmit();
    },
    handleSubmit,
    handleBack: () => void navigate(ROUTES.home),
  };
};
