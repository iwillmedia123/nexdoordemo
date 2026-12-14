import { useState, useCallback } from 'react';
import type { BookingWizardState, BookingSnapshot } from '../../types/booking.types';
import { BookingApplicationService } from '../../services/application/BookingApplicationService';

const applicationService = new BookingApplicationService();

export function useBooking() {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [completedBooking, setCompletedBooking] = useState<BookingSnapshot | null>(null);

  const submitOrder = useCallback(async (state: BookingWizardState) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const snapshot = await applicationService.submitBooking({ wizardState: state });
      setCompletedBooking(snapshot);
      return snapshot;
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : 'Submission failed');
      return null;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  return {
    isSubmitting,
    submitError,
    completedBooking,
    submitOrder,
  };
}
