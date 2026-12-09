import { ApiError } from '../ApiError';

export const isRateLimitError = (error: Error | null) => error instanceof ApiError && error.status === 429;
