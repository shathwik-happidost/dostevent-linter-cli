export const APP_NAME = 'dostevent-lint';
export const APP_VERSION = '1.0.0';
export const APP_DESCRIPTION = 'Happi Dost CLI linter for DostEvent JSON validation';

export const EXIT_CODES = {
  SUCCESS: 0,
  VALIDATION_ERROR: 1,
  FILE_NOT_FOUND: 2,
  INVALID_JSON: 3,
  UNEXPECTED_ERROR: 99,
} as const;
