/**
 * @file number.utils.ts
 * @description Number formatting, rounding, and range utilities.
 * @module shared/utils
 */

/**
 * Clamps a number between a minimum and maximum value
 */
export function clampNumber(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Rounds a number to specified decimal places
 */
export function roundToDecimals(value: number, decimals = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}
