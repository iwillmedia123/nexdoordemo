import type { GuestDetails, BookingWizardState } from '../types/booking.types';

export function validateGuestDetails(guest: GuestDetails): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!guest.fullName || guest.fullName.trim().length === 0) {
    errors.fullName = 'Full name is required.';
  }

  if (!guest.phone || !/^\+?[0-9]{10,12}$/.test(guest.phone.replace(/\s+/g, ''))) {
    errors.phone = 'Valid 10-digit phone number is required.';
  }

  if (!guest.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guest.email)) {
    errors.email = 'Valid email address is required.';
  }

  if (!guest.addressLine || guest.addressLine.trim().length === 0) {
    errors.addressLine = 'Service location address is required.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateBookingWizardStep(state: BookingWizardState): { isValid: boolean; errorReason?: string } {
  if (state.currentStep >= 2 && !state.serviceId) {
    return { isValid: false, errorReason: 'Please select a primary cleaning service.' };
  }
  if (state.currentStep >= 3 && !state.categoryId) {
    return { isValid: false, errorReason: 'Please select a service category.' };
  }
  if (state.currentStep >= 4 && !state.packageId) {
    return { isValid: false, errorReason: 'Please select a cleaning package offering.' };
  }
  if (state.currentStep >= 6 && !state.bookingDate) {
    return { isValid: false, errorReason: 'Please select an appointment date.' };
  }
  if (state.currentStep >= 7 && !state.selectedSlotTime) {
    return { isValid: false, errorReason: 'Please select an available time slot.' };
  }
  return { isValid: true };
}
