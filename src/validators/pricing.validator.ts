import type { CalculatePriceDTO, CreateCouponDTO } from '../dto/pricing.dto';

export function validateCalculatePriceInput(dto: CalculatePriceDTO): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (dto.packageBasePrice === undefined || isNaN(dto.packageBasePrice) || dto.packageBasePrice < 0) {
    errors.packageBasePrice = 'Package base price must be a non-negative number.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateCreateCoupon(dto: CreateCouponDTO): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!dto.code || dto.code.trim().length === 0) {
    errors.code = 'Coupon code is required.';
  } else if (!/^[A-Z0-9_-]+$/.test(dto.code)) {
    errors.code = 'Coupon code must be uppercase alphanumeric (e.g. WELCOME10).';
  }

  if (dto.discountValue === undefined || dto.discountValue <= 0) {
    errors.discountValue = 'Discount value must be greater than 0.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
