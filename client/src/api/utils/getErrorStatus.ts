import { ApiError } from '../ApiError';

// HTTP status of a failed request; null when there was no response at all (offline, timeout)
export const getErrorStatus = (error: unknown) => (error instanceof ApiError ? error.status : null);
