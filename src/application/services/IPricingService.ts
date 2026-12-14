/**
 * @file IPricingService.ts
 * @description Domain Service Contract for price calculations, discounts, deposit rules, and refunds.
 * @module domain/services
 */

import type { Result } from '../../shared/core/Result';
import type { Money } from '../../domain/value-objects/Money';

export interface PriceCalculationResultDTO {
  readonly basePrice: Money;
  readonly attributeModifiers: Money;
  readonly packagePrice: Money;
  readonly subtotal: Money;
  readonly discountAmount: Money;
  readonly finalTotal: Money;
  readonly requiredDeposit: Money;
}

export interface IPricingService {
  calculatePrice(
    serviceId: string,
    categoryId?: string,
    attributeValueIds?: string[],
    packageId?: string
  ): Promise<Result<PriceCalculationResultDTO>>;
  calculateDiscount(amount: Money, couponCode?: string): Promise<Result<Money>>;
  applyCoupon(couponCode: string, amount: Money): Promise<Result<{ discountAmount: Money; finalAmount: Money }>>;
  calculateDeposit(totalAmount: Money, serviceId: string): Promise<Result<Money>>;
  calculateRefund(bookingId: string, cancellationReason?: string): Promise<Result<Money>>;
}
