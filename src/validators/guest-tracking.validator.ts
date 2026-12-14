import type { GuestLookupInput } from '../types/guest-tracking.types';

export function validateGuestLookupInput(input: GuestLookupInput): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!input.trackingId || input.trackingId.trim().length === 0) {
    errors.trackingId = 'Tracking Reference ID is required.';
  }

  if (!input.phoneNumber || !/^\+?[0-9]{10,12}$/.test(input.phoneNumber.replace(/\s+/g, ''))) {
    errors.phoneNumber = 'Valid 10-digit registered phone number is required.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
