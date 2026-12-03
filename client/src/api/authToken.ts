import { createStorage } from '@/lib/storage';

import { AUTH_TOKEN_STORAGE_KEY } from './constants';

// Session token from the backend: kept in localStorage so the user stays logged in after a reload.
// If storage is blocked (private mode), lib/storage keeps it in memory until the tab is closed
const storage = createStorage();

export const getAuthToken = () => storage.get(AUTH_TOKEN_STORAGE_KEY);

export const saveAuthToken = (token: string) => storage.set(AUTH_TOKEN_STORAGE_KEY, token);

export const clearAuthToken = () => storage.remove(AUTH_TOKEN_STORAGE_KEY);
