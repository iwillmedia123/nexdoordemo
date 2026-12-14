/**
 * @file Payment.ts
 * @description Payment Domain Entity.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { PaymentStatus } from '../../shared/enums';
import type { Money } from '../value-objects/Money';
import type { PaymentReference } from '../value-objects/PaymentReference';

export interface PaymentEntity extends BaseEntity {
  bookingId: string;
  amount: Money;
  status: PaymentStatus;
  reference: PaymentReference;
  paymentMethod: string;
  gatewayResponse?: Record<string, unknown>;
}
