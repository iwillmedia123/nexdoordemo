/**
 * @file object.utils.ts
 * @description Object immutability and sanitization helpers.
 * @module shared/utils
 */

/**
 * Removes properties with null, undefined, or empty string values from an object
 */
export function removeEmptyProperties<T extends Record<string, unknown>>(obj: T): Partial<T> {
  const result: Partial<T> = {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const val = obj[key];
      if (val !== null && val !== undefined && val !== '') {
        result[key] = val;
      }
    }
  }
  return result;
}
