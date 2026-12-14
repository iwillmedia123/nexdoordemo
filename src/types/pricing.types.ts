export interface PricingCalculationInput {
  packageBasePrice: number;
  attributeModifiers: number[];
  addonPrices: number[];
  couponCode?: string;
  taxRatePercent?: number; // e.g. 18% GST
  depositPercent?: number; // e.g. 20% deposit
}

export interface PricingCalculationResult {
  basePrice: number;
  attributeTotal: number;
  addonTotal: number;
  subtotal: number;
  couponDiscount: number;
  appliedCouponCode?: string;
  taxAmount: number;
  depositRequired: number;
  balanceDue: number;
  grandTotal: number;
  calculatedAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'PERCENTAGE' | 'FLAT';
  discountValue: number;
  minBookingValue: number;
  maxDiscountAmount?: number;
  status: 'ACTIVE' | 'EXPIRED' | 'INACTIVE';
  validFrom: string;
  validUntil: string;
}

export interface PricingSnapshot {
  id: string;
  bookingId?: string;
  result: PricingCalculationResult;
  createdAt: string;
}
