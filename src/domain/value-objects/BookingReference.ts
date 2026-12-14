/**
 * @file BookingReference.ts
 * @description Immutable BookingReference Value Object (e.g. "NEX-849201").
 * @module domain/value-objects
 */

import { ValidationError } from '../../shared/errors';

export class BookingReference {
  public readonly code: string;

  constructor(code?: string) {
    if (code) {
      if (!/^NEX-[A-Z0-9]{6,10}$/i.test(code.trim())) {
        throw new ValidationError(`Invalid booking reference code format: '${code}'`);
      }
      this.code = code.trim().toUpperCase();
    } else {
      const randomPart = Math.floor(100000 + Math.random() * 900000);
      this.code = `NEX-${randomPart}`;
    }
    Object.freeze(this);
  }

  public equals(other: BookingReference): boolean {
    return this.code === other.code;
  }
}
