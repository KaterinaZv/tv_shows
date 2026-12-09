import { API_BASE_URL } from '../constants';
import type { RequestOptions } from '../types';

// Our API URL with query params; empty and undefined params are skipped
export const buildUrl = (path: string, params: RequestOptions['params'] = {}) => {
  const url = new URL(`${API_BASE_URL}${path}`, window.location.origin);

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') url.searchParams.set(key, String(value));
  });

  return url;
};
