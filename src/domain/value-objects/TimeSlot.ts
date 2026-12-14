/**
 * @file TimeSlot.ts
 * @description Immutable TimeSlot Value Object representing a daily appointment window.
 * @module domain/value-objects
 */

import { ValidationError } from '../../shared/errors';

export class TimeSlot {
  public readonly startTime: string; // e.g. "11:30 AM"
  public readonly endTime: string;   // e.g. "02:30 PM"
  public readonly slotLabel: string; // e.g. "11:30 AM - 02:30 PM"

  constructor(startTime: string, endTime?: string) {
    if (!startTime || startTime.trim().length === 0) {
      throw new ValidationError('Time slot start time is required.');
    }
    this.startTime = startTime.trim();
    this.endTime = endTime?.trim() || '';
    this.slotLabel = this.endTime ? `${this.startTime} - ${this.endTime}` : this.startTime;
    Object.freeze(this);
  }

  public equals(other: TimeSlot): boolean {
    return this.startTime === other.startTime && this.endTime === other.endTime;
  }
}
