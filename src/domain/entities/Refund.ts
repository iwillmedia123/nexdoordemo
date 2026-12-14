/**
 * @file Refund.ts
 * @description Refund Domain Entity.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { RefundStatus } from '../../shared/enums';
import type { Money } from '../value-objects/Money';

export interface RefundEntity extends BaseEntity {
  paymentId: string;
  bookingId: string;
  amount: Money;
  status: RefundStatus;
  reason: string;
  processedAt?: string;
}
