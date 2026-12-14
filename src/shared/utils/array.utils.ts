/**
 * @file array.utils.ts
 * @description Array filtering, grouping, and deduplication helpers.
 * @module shared/utils
 */

/**
 * Deduplicates an array based on primitive values or a selector function
 */
export function uniqueArray<T>(arr: T[], keySelector?: (item: T) => unknown): T[] {
  if (!keySelector) {
    return Array.from(new Set(arr));
  }
  const seen = new Set();
  return arr.filter((item) => {
    const key = keySelector(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * Groups an array of objects by a property key
 */
export function groupByProperty<T extends Record<string, unknown>>(
  array: T[],
  key: keyof T
): Record<string, T[]> {
  return array.reduce((groups, item) => {
    const groupKey = String(item[key]);
    groups[groupKey] = groups[groupKey] || [];
    groups[groupKey].push(item);
    return groups;
  }, {} as Record<string, T[]>);
}
