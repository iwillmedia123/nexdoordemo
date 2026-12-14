import { BOOKING_STEPS_META } from '../../constants/booking.constants';
import type { BookingStep } from '../../types/booking.types';

export function useBookingSteps(currentStep: BookingStep) {
  return {
    steps: BOOKING_STEPS_META,
    currentStepMeta: BOOKING_STEPS_META.find((s) => s.step === currentStep),
    isFirstStep: currentStep === 1,
    isFinalStep: currentStep === 9,
  };
}
