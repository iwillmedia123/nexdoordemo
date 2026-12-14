import type { PricingCalculationInput, PricingCalculationResult, Coupon } from '../../types/pricing.types';
import { CouponValidator } from './CouponValidator';
import { DEFAULT_TAX_RATE_PERCENT, DEFAULT_DEPOSIT_PERCENT } from '../../constants/pricing.constants';

export class PricingCalculator {
  public static calculate(input: PricingCalculationInput, activeCoupon?: Coupon | null): PricingCalculationResult {
    const basePrice = Math.max(0, input.packageBasePrice);

    // Sum attribute modifiers
    const attributeTotal = input.attributeModifiers.reduce((acc, curr) => acc + curr, 0);

    // Sum addon prices
    const addonTotal = input.addonPrices.reduce((acc, curr) => acc + curr, 0);

    // Subtotal
    const subtotal = basePrice + attributeTotal + addonTotal;

    // Coupon discount
    let couponDiscount = 0;
    let appliedCouponCode: string | undefined = undefined;

    if (activeCoupon) {
      const validation = CouponValidator.validate(activeCoupon, subtotal);
      if (validation.isValid) {
        couponDiscount = validation.discountAmount;
        appliedCouponCode = activeCoupon.code;
      }
    }

    const discountedSubtotal = Math.max(0, subtotal - couponDiscount);

    // Tax Calculation
    const taxRate = input.taxRatePercent !== undefined ? input.taxRatePercent : DEFAULT_TAX_RATE_PERCENT;
    const taxAmount = Math.round((discountedSubtotal * taxRate) / 100);

    // Grand Total
    const grandTotal = discountedSubtotal + taxAmount;

    // Booking Deposit Calculation
    const depositPercent = input.depositPercent !== undefined ? input.depositPercent : DEFAULT_DEPOSIT_PERCENT;
    const depositRequired = Math.round((grandTotal * depositPercent) / 100);
    const balanceDue = grandTotal - depositRequired;

    return {
      basePrice,
      attributeTotal,
      addonTotal,
      subtotal,
      couponDiscount,
      appliedCouponCode,
      taxAmount,
      depositRequired,
      balanceDue,
      grandTotal,
      calculatedAt: new Date().toISOString(),
    };
  }
}
