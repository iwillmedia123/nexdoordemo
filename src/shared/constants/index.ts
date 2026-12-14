/**
 * @file index.ts
 * @description Centralized enterprise application constants.
 * @module shared/constants
 */

export const APP_NAME = 'NEXDOOR Cleaning Solutions';
export const COMPANY_NAME = 'NEXDOOR Services Private Limited';
export const SUPPORT_PHONE = '+91 98765 43210';
export const SUPPORT_EMAIL = 'support@nexdoor.in';

export const DEFAULT_COUNTRY = 'India';
export const DEFAULT_STATE = 'Kerala';
export const DEFAULT_CITY = 'Kochi';
export const DEFAULT_CURRENCY = 'INR';
export const CURRENCY_SYMBOL = '₹';
export const DEFAULT_TIMEZONE = 'Asia/Kolkata';

export const DATE_FORMAT = {
  DISPLAY: 'dd MMM yyyy',
  ISO: 'yyyy-MM-dd',
  TIME_12H: 'hh:mm a',
  FULL_DATETIME: 'dd MMM yyyy, hh:mm a'
} as const;

export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  LIMIT: 10,
  MAX_LIMIT: 100
} as const;

export const FILE_UPLOAD_LIMITS = {
  MAX_IMAGE_SIZE_BYTES: 5 * 1024 * 1024, // 5 MB
  MAX_DOC_SIZE_BYTES: 10 * 1024 * 1024  // 10 MB
} as const;

export const SUPPORTED_IMAGE_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/avif'
] as const;

export const SUPPORTED_DOCUMENT_TYPES = [
  'application/pdf',
  'text/csv'
] as const;

export const BOOKING_DEPOSITS = {
  HOUSE_CLEANING: 299,
  CAR_WASH: 199,
  LAUNDRY: 149,
  DEFAULT: 299
} as const;
