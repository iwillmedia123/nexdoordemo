import type { PricingCalculationInput } from '../types/pricing.types';

export interface CalculatePriceDTO extends PricingCalculationInput {}

export interface CreateCouponDTO {
  code: string;
  discountType: 'PERCENTAGE' | 'FLAT';
  discountValue: number;
  minBookingValue: number;
  maxDiscountAmount?: number;
  validFrom: string;
  validUntil: string;
}
