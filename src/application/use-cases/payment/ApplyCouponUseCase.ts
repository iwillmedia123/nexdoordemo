/**
 * @file ApplyCouponUseCase.ts
 * @description Application Use Case for applying promotional vouchers.
 * @module application/use-cases/payment
 */

import type { ICouponService, CouponValidationResultDTO } from '../../services/ICouponService';
import type { Money } from '../../../domain/value-objects/Money';
import { Result } from '../../../shared/core/Result';

export interface ApplyCouponInput {
  couponCode: string;
  totalAmount: Money;
}

export class ApplyCouponUseCase {
  private readonly couponService: ICouponService;

  constructor(couponService: ICouponService) {
    this.couponService = couponService;
  }

  public async execute(input: ApplyCouponInput): Promise<Result<CouponValidationResultDTO>> {
    return this.couponService.validateCoupon(input.couponCode, input.totalAmount);
  }
}
