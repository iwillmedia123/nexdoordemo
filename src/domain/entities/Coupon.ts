/**
 * @file Coupon.ts
 * @description Coupon / Voucher Domain Entity.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { Money } from '../value-objects/Money';

export interface CouponEntity extends BaseEntity {
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number; // percentage (e.g. 10) or fixed amount
  minBookingAmount?: Money;
  maxDiscountAmount?: Money;
  validFrom: string;
  validUntil: string;
  usageLimit?: number;
  usageCount: number;
}
