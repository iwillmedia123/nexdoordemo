import type { Coupon } from '../../types/pricing.types';

export class CouponValidator {
  public static validate(coupon: Coupon, currentSubtotal: number): { isValid: boolean; discountAmount: number; errorReason?: string } {
    if (coupon.status !== 'ACTIVE') {
      return { isValid: false, discountAmount: 0, errorReason: 'Coupon code is no longer active.' };
    }

    if (currentSubtotal < coupon.minBookingValue) {
      return {
        isValid: false,
        discountAmount: 0,
        errorReason: `Minimum booking value of ₹${coupon.minBookingValue} required for coupon ${coupon.code}.`,
      };
    }

    let discountAmount = 0;
    if (coupon.discountType === 'PERCENTAGE') {
      discountAmount = (currentSubtotal * coupon.discountValue) / 100;
      if (coupon.maxDiscountAmount && discountAmount > coupon.maxDiscountAmount) {
        discountAmount = coupon.maxDiscountAmount;
      }
    } else if (coupon.discountType === 'FLAT') {
      discountAmount = coupon.discountValue;
    }

    discountAmount = Math.min(discountAmount, currentSubtotal);

    return {
      isValid: true,
      discountAmount,
    };
  }
}
