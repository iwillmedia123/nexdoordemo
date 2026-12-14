/**
 * @file ICouponService.ts
 * @description Domain Service Contract for coupon validation and redemption.
 * @module domain/services
 */

import type { Result } from '../../shared/core/Result';
import type { Money } from '../../domain/value-objects/Money';

export interface CouponValidationResultDTO {
  readonly code: string;
  readonly isValid: boolean;
  readonly discountAmount: Money;
  readonly message: string;
}

export interface ICouponService {
  validateCoupon(code: string, totalAmount: Money): Promise<Result<CouponValidationResultDTO>>;
  redeemCoupon(code: string, bookingId: string): Promise<Result<boolean>>;
}
