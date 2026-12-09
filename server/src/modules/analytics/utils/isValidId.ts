import { MAX_ID_LENGTH } from '../constants';

export const isValidId = (value: unknown): value is string =>
  typeof value === 'string' && value.length > 0 && value.length <= MAX_ID_LENGTH;
