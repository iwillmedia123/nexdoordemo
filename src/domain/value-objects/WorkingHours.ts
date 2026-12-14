/**
 * @file WorkingHours.ts
 * @description Immutable WorkingHours Value Object.
 * @module domain/value-objects
 */

export class WorkingHours {
  public readonly dayOfWeek: string;
  public readonly openTime: string;
  public readonly closeTime: string;
  public readonly isOperating: boolean;

  constructor(dayOfWeek: string, openTime = '08:00 AM', closeTime = '08:00 PM', isOperating = true) {
    this.dayOfWeek = dayOfWeek;
    this.openTime = openTime;
    this.closeTime = closeTime;
    this.isOperating = isOperating;
    Object.freeze(this);
  }
}
