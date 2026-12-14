/**
 * @file EmailAddress.ts
 * @description Immutable EmailAddress Value Object.
 * @module domain/value-objects
 */

import { ValidationError } from '../../shared/errors';
import { isValidEmail } from '../../shared/validators';

export class EmailAddress {
  public readonly value: string;

  constructor(email: string) {
    if (!isValidEmail(email)) {
      throw new ValidationError(`Invalid email address format: '${email}'`);
    }
    this.value = email.trim().toLowerCase();
    Object.freeze(this);
  }

  public equals(other: EmailAddress): boolean {
    return this.value === other.value;
  }
}
