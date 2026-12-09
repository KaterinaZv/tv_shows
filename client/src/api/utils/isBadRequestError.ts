import { ApiError } from '../ApiError';

// The backend rejected the input (e.g. an invalid email)
export const isBadRequestError = (error: Error | null) => error instanceof ApiError && error.status === 400;
