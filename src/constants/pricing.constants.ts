import type { Coupon } from '../types/pricing.types';

export const DEFAULT_TAX_RATE_PERCENT = 18; // 18% GST Standard Rate
export const DEFAULT_DEPOSIT_PERCENT = 20; // 20% Initial Booking Deposit

export const INITIAL_MOCK_COUPONS: Coupon[] = [
  {
    id: 'coup_001',
    code: 'WELCOME10',
    discountType: 'PERCENTAGE',
    discountValue: 10,
    minBookingValue: 1500,
    maxDiscountAmount: 500,
    status: 'ACTIVE',
    validFrom: '2026-01-01T00:00:00Z',
    validUntil: '2026-12-31T23:59:59Z',
  },
  {
    id: 'coup_002',
    code: 'DEEPFRESH20',
    discountType: 'FLAT',
    discountValue: 300,
    minBookingValue: 2500,
    status: 'ACTIVE',
    validFrom: '2026-01-01T00:00:00Z',
    validUntil: '2026-12-31T23:59:59Z',
  },
  {
    id: 'coup_003',
    code: 'FESTIVE500',
    discountType: 'FLAT',
    discountValue: 500,
    minBookingValue: 4000,
    status: 'ACTIVE',
    validFrom: '2026-01-01T00:00:00Z',
    validUntil: '2026-12-31T23:59:59Z',
  },
];
