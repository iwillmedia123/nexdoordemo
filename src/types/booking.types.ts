import type { PricingCalculationResult } from './pricing.types';

export type BookingStep = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type BookingStatus = 'DRAFT' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export interface GuestDetails {
  fullName: string;
  phone: string;
  email: string;
  addressLine: string;
  city: string;
  pincode: string;
}

export interface BookingWizardState {
  currentStep: BookingStep;
  serviceId?: string;
  serviceName?: string;
  categoryId?: string;
  categoryName?: string;
  packageId?: string;
  packageName?: string;
  packageBasePrice: number;
  selectedAttributes: Record<string, number>; // attrCode -> priceModifier
  bookingDate?: string;
  selectedSlotTime?: string;
  couponCode?: string;
  guestDetails: GuestDetails;
  pricingResult?: PricingCalculationResult;
}

export interface BookingSnapshot {
  id: string;
  trackingId: string;
  wizardState: BookingWizardState;
  pricingResult: PricingCalculationResult;
  status: BookingStatus;
  createdAt: string;
}
