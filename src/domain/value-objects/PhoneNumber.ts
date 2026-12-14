/**
 * @file PhoneNumber.ts
 * @description Immutable PhoneNumber Value Object.
 * @module domain/value-objects
 */

import { ValidationError } from '../../shared/errors';
import { isValidIndianPhone } from '../../shared/validators';
import { formatIndianPhone, sanitizePhoneDigits } from '../../shared/utils';

export class PhoneNumber {
  public readonly rawValue: string;
  public readonly digits: string;

  constructor(phone: string) {
    if (!isValidIndianPhone(phone)) {
      throw new ValidationError(`Invalid 10-digit Indian phone number: '${phone}'`);
    }
    this.rawValue = phone.trim();
    this.digits = sanitizePhoneDigits(phone);
    Object.freeze(this);
  }

  public getFormatted(): string {
    return formatIndianPhone(this.digits);
  }

  public equals(other: PhoneNumber): boolean {
    return this.digits === other.digits;
  }
}
