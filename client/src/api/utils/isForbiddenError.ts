import { ApiError } from '../ApiError';

// The backend refused access: a missing or wrong admin key
export const isForbiddenError = (error: Error | null) => error instanceof ApiError && error.status === 403;
