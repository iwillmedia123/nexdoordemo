/**
 * @file Money.ts
 * @description Immutable Money Value Object handling monetary amounts & currency formats.
 * @module domain/value-objects
 */

import { ValidationError } from '../../shared/errors';
import { formatINR } from '../../shared/utils';

export class Money {
  public readonly amount: number;
  public readonly currency: string;

  constructor(amount: number, currency = 'INR') {
    if (isNaN(amount) || amount < 0) {
      throw new ValidationError('Money amount must be a non-negative number.');
    }
    this.amount = Math.round(amount * 100) / 100;
    this.currency = currency.toUpperCase();
    Object.freeze(this);
  }

  public static zero(currency = 'INR'): Money {
    return new Money(0, currency);
  }

  public static create(amount: number, currency = 'INR'): Money {
    return new Money(amount, currency);
  }

  public add(other: Money): Money {
    if (this.currency !== other.currency) {
      throw new ValidationError(`Cannot add money of currency ${other.currency} to ${this.currency}`);
    }
    return new Money(this.amount + other.amount, this.currency);
  }

  public subtract(other: Money): Money {
    if (this.currency !== other.currency) {
      throw new ValidationError(`Cannot subtract money of currency ${other.currency} from ${this.currency}`);
    }
    if (this.amount < other.amount) {
      throw new ValidationError('Resulting monetary value cannot be negative');
    }
    return new Money(this.amount - other.amount, this.currency);
  }

  public multiply(factor: number): Money {
    if (factor < 0) {
      throw new ValidationError('Multiplication factor cannot be negative');
    }
    return new Money(this.amount * factor, this.currency);
  }

  public formatDisplay(): string {
    if (this.currency === 'INR') {
      return formatINR(this.amount);
    }
    return `${this.currency} ${this.amount.toFixed(2)}`;
  }

  public equals(other: Money): boolean {
    return this.amount === other.amount && this.currency === other.currency;
  }
}
