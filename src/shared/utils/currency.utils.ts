/**
 * @file currency.utils.ts
 * @description Currency formatting and calculation utilities.
 * @module shared/utils
 */

/**
 * Formats a number into Indian Rupee currency format (e.g., 1499 -> ₹1,499)
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

/**
 * Parses numeric price from a string (e.g. "₹1,499" -> 1499)
 */
export function parsePriceNumber(priceStr: string): number {
  const numericOnly = priceStr.replace(/[^0-9.]/g, '');
  const parsed = parseFloat(numericOnly);
  return isNaN(parsed) ? 0 : parsed;
}
