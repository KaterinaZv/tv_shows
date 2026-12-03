import type { FeatureFlagErrorCode } from './types';

export class FeatureFlagError extends Error {
  readonly code: FeatureFlagErrorCode;

  constructor(code: FeatureFlagErrorCode, message: string) {
    super(message);
    this.name = 'FeatureFlagError';
    this.code = code;
  }
}
