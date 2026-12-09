export type HttpMethod = 'GET' | 'POST' | 'DELETE';

export type RequestOptions = {
  params?: Record<string, string | number | undefined>;
  signal?: AbortSignal;
  // Sent as JSON
  body?: unknown;
  // Extra headers on top of auth and content type (e.g. the admin key)
  headers?: Record<string, string>;
  // The request survives closing the tab (analytics sent on page hide)
  keepalive?: boolean;
};
