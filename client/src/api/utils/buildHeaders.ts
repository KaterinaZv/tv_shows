// A logged-in user is identified by the session token; a guest sends no Authorization header
export const buildHeaders = (token: string | null, hasBody: boolean) => {
  const headers: Record<string, string> = {};

  if (token) headers.Authorization = `Bearer ${token}`;
  if (hasBody) headers['Content-Type'] = 'application/json';

  return headers;
};
