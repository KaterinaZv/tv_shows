import { ApiError } from './ApiError';
import { getAuthToken } from './authToken';
import { REQUEST_TIMEOUT_MS } from './constants';
import type { HttpMethod, RequestOptions } from './types';
import { buildHeaders } from './utils/buildHeaders';
import { buildUrl } from './utils/buildUrl';

const request = async <T>(
  method: HttpMethod,
  path: string,
  { params, signal, body, headers, keepalive }: RequestOptions = {},
): Promise<T> => {
  // The request is aborted either by React Query (a newer query) or by the timeout on a hanging network
  const timeoutSignal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  const response = await fetch(buildUrl(path, params), {
    method,
    headers: { ...buildHeaders(getAuthToken(), body !== undefined), ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal,
    keepalive,
  });

  if (!response.ok) {
    throw new ApiError(response.status);
  }

  // 204 No Content (e.g. logout) has no body to parse
  if (response.status === 204) return undefined as T;

  return (await response.json()) as T;
};

// DAL: a thin wrapper over fetch for our backend. Endpoints and mapping live in tasks
export const httpClient = {
  get: <T>(path: string, options?: RequestOptions) => request<T>('GET', path, options),
  post: <T>(path: string, options?: RequestOptions) => request<T>('POST', path, options),
  delete: <T>(path: string, options?: RequestOptions) => request<T>('DELETE', path, options),
};
