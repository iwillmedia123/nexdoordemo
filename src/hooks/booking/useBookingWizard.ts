import { useState, useCallback } from 'react';
import type { BookingStep, BookingWizardState, GuestDetails } from '../../types/booking.types';
import { BookingWorkflowService } from '../../services/application/BookingWorkflowService';
import { validateBookingWizardStep } from '../../validators/booking.validator';

const workflowService = new BookingWorkflowService();

const initialGuest: GuestDetails = {
  fullName: 'Aditya Sharma',
  phone: '9876543210',
  email: 'aditya.sharma@example.com',
  addressLine: 'Flat 402, Green Acres Heights, Indiranagar',
  city: 'Bengaluru',
  pincode: '560038',
};

const initialState: BookingWizardState = {
  currentStep: 1,
  packageBasePrice: 3499,
  selectedAttributes: {},
  guestDetails: initialGuest,
};

export function useBookingWizard() {
  const [wizardState, setWizardState] = useState<BookingWizardState>(initialState);
  const [stepError, setStepError] = useState<string | null>(null);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);

  const updateState = useCallback((updates: Partial<BookingWizardState>) => {
    setWizardState((prev) => ({ ...prev, ...updates }));
  }, []);

  const recalculatePrice = useCallback(async (stateToCalc: BookingWizardState) => {
    setIsCalculating(true);
    try {
      const res = await workflowService.calculateWizardPrice(stateToCalc);
      setWizardState((prev) => ({ ...prev, pricingResult: res }));
    } catch (err: unknown) {
      console.error(err);
    } finally {
      setIsCalculating(false);
    }
  }, []);

  const goToStep = useCallback(async (targetStep: BookingStep) => {
    setStepError(null);
    setWizardState((prev) => {
      const next = { ...prev, currentStep: targetStep };
      const validation = validateBookingWizardStep(next);
      if (!validation.isValid && targetStep > prev.currentStep) {
        setStepError(validation.errorReason || 'Step validation error');
        return prev;
      }
      recalculatePrice(next);
      return next;
    });
  }, [recalculatePrice]);

  const nextStep = useCallback(() => {
    if (wizardState.currentStep < 9) {
      goToStep((wizardState.currentStep + 1) as BookingStep);
    }
  }, [wizardState.currentStep, goToStep]);

  const prevStep = useCallback(() => {
    if (wizardState.currentStep > 1) {
      goToStep((wizardState.currentStep - 1) as BookingStep);
    }
  }, [wizardState.currentStep, goToStep]);

  return {
    wizardState,
    stepError,
    isCalculating,
    updateState,
    goToStep,
    nextStep,
    prevStep,
    recalculatePrice,
  };
}
