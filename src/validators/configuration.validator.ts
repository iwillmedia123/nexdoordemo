import type {
  PlatformConfigState,
  CrossDomainValidationError,
  BusinessProfileConfig,
  BookingConfig,
  AvailabilityConfig,
  PricingConfig,
} from '../types/configuration.types';

export const validateBusinessProfile = (profile: Partial<BusinessProfileConfig>): string[] => {
  const errors: string[] = [];
  if (profile.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
    errors.push('Invalid email format for Business Profile');
  }
  if (profile.phone && profile.phone.length < 8) {
    errors.push('Phone number must be at least 8 digits');
  }
  return errors;
};

export const validateBookingConfig = (booking: Partial<BookingConfig>): string[] => {
  const errors: string[] = [];
  if (booking.advanceBookingWindowDays !== undefined && booking.advanceBookingWindowDays < 1) {
    errors.push('Advance booking window must be at least 1 day');
  }
  if (booking.slotDurationMinutes !== undefined && booking.slotDurationMinutes < 15) {
    errors.push('Slot duration must be at least 15 minutes');
  }
  return errors;
};

export const validateAvailabilityConfig = (availability: Partial<AvailabilityConfig>): string[] => {
  const errors: string[] = [];
  if (availability.maxDailyCapacity !== undefined && availability.maxDailyCapacity < 1) {
    errors.push('Max daily capacity must be at least 1');
  }
  return errors;
};

export const validatePricingConfig = (pricing: Partial<PricingConfig>): string[] => {
  const errors: string[] = [];
  if (pricing.taxPercentage !== undefined && (pricing.taxPercentage < 0 || pricing.taxPercentage > 100)) {
    errors.push('Tax percentage must be between 0% and 100%');
  }
  if (pricing.depositPercentage !== undefined && (pricing.depositPercentage < 0 || pricing.depositPercentage > 100)) {
    errors.push('Deposit percentage must be between 0% and 100%');
  }
  return errors;
};

/**
 * Cross-domain Dependency Validation (Executed in Application Service before Publish)
 */
export const validateCrossDomainDependencies = (state: PlatformConfigState): CrossDomainValidationError[] => {
  const errors: CrossDomainValidationError[] = [];

  // Rule 1: Deposit Flag requires depositPercentage > 0
  if (state.featureFlags.enableDeposits && state.pricing.depositPercentage <= 0) {
    errors.push({
      domain: 'feature_flags',
      field: 'enableDeposits',
      message: 'Feature flag "Enable Deposits" is ON, but pricing depositPercentage is 0%',
      ruleCode: 'DEP_FLAG_ZERO_AMOUNT',
    });
  }

  // Rule 2: Booking slot buffer should not exceed slot duration
  if (state.booking.bookingBufferMinutes >= state.booking.slotDurationMinutes) {
    errors.push({
      domain: 'booking',
      field: 'bookingBufferMinutes',
      message: `Booking buffer (${state.booking.bookingBufferMinutes}m) must be strictly less than slot duration (${state.booking.slotDurationMinutes}m)`,
      ruleCode: 'BUFFER_EXCEEDS_SLOT_DURATION',
    });
  }

  // Rule 3: Max Concurrent Bookings cannot exceed Max Daily Capacity
  if (state.availability.maxConcurrentBookings > state.availability.maxDailyCapacity) {
    errors.push({
      domain: 'availability',
      field: 'maxConcurrentBookings',
      message: `Max concurrent bookings (${state.availability.maxConcurrentBookings}) cannot exceed daily capacity (${state.availability.maxDailyCapacity})`,
      ruleCode: 'CONCURRENT_EXCEEDS_DAILY_CAPACITY',
    });
  }

  // Rule 4: Coupon Flag requires valid Coupon Behavior
  if (state.featureFlags.enableCoupons && state.pricing.couponBehavior === 'DISABLED') {
    errors.push({
      domain: 'pricing',
      field: 'couponBehavior',
      message: 'Feature flag "Enable Coupons" is ON, but pricing couponBehavior is set to DISABLED',
      ruleCode: 'COUPON_FLAG_BEHAVIOR_MISMATCH',
    });
  }

  return errors;
};
