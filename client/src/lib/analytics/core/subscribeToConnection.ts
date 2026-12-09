// Calls back when the browser goes offline or back online; returns a function that unsubscribes
export const subscribeToConnection = (onChange: (isOnline: boolean) => void, target: Window = window) => {
  const handleOnline = () => onChange(true);
  const handleOffline = () => onChange(false);

  target.addEventListener('online', handleOnline);
  target.addEventListener('offline', handleOffline);

  return () => {
    target.removeEventListener('online', handleOnline);
    target.removeEventListener('offline', handleOffline);
  };
};
