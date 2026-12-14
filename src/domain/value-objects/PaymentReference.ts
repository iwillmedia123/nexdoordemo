/**
 * @file PaymentReference.ts
 * @description Immutable PaymentReference Value Object.
 * @module domain/value-objects
 */

import { ValidationError } from '../../shared/errors';

export class PaymentReference {
  public readonly transactionId: string;
  public readonly gateway: string;

  constructor(transactionId: string, gateway = 'demo') {
    if (!transactionId || transactionId.trim().length === 0) {
      throw new ValidationError('Payment transaction ID cannot be empty.');
    }
    this.transactionId = transactionId.trim();
    this.gateway = gateway.trim().toLowerCase();
    Object.freeze(this);
  }
}
