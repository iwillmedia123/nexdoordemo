/**
 * @file date.utils.ts
 * @description Pure date manipulation and formatting utilities.
 * @module shared/utils
 */

/**
 * Returns true if a given date is in the past (before today 00:00:00)
 */
export function isPastDate(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);
  return target.getTime() < today.getTime();
}

/**
 * Formats a Date object to readable display string (e.g., "Mon, Aug 5")
 */
export function formatDateDisplay(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
}

/**
 * Formats a Date object to ISO date string YYYY-MM-DD
 */
export function toISODateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
