/**
 * @file phone.utils.ts
 * @description Phone number formatting and normalization utilities.
 * @module shared/utils
 */

/**
 * Formats a 10-digit Indian phone number (e.g., 9876543210 -> +91 98765 43210)
 */
export function formatIndianPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  const tenDigits = digits.slice(-10);
  if (tenDigits.length !== 10) return phone;
  return `+91 ${tenDigits.slice(0, 5)} ${tenDigits.slice(5)}`;
}

/**
 * Strips non-digit characters from a phone number string
 */
export function sanitizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}
