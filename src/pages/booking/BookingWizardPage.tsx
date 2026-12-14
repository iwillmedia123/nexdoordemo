import React from 'react';
import { useBookingWizard } from '../../hooks/booking/useBookingWizard';
import { useBooking } from '../../hooks/booking/useBooking';
import { useServices } from '../../hooks/services/useServices';
import { useCategories } from '../../hooks/categories/useCategories';
import { usePackages } from '../../hooks/packages/usePackages';

import { BookingStepper } from './BookingStepper';
import { BookingSummary } from './BookingSummary';
import { GuestInformation } from './GuestInformation';
import { PaymentSummary } from './PaymentSummary';
import { BookingReview } from './BookingReview';
import { BookingConfirmation } from './BookingConfirmation';

import { HealthIndicator } from '../../components/health/HealthIndicator';
import { AppButton } from '../../components/primitives/AppButton';
import { AppSelect } from '../../components/primitives/AppSelect';
import { AppInput } from '../../components/primitives/AppInput';

export const BookingWizardPage: React.FC = () => {
  const { wizardState, stepError, updateState, nextStep, prevStep, goToStep } = useBookingWizard();
  const { submitOrder, isSubmitting, completedBooking, submitError } = useBooking();

  const { services } = useServices();
  const { categories } = useCategories();
  const { packages } = usePackages();

  if (completedBooking) {
    return <BookingConfirmation snapshot={completedBooking} />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-white tracking-wide">Enterprise Booking Wizard</h1>
            <HealthIndicator status="Healthy" label="Stateless Orchestrator Active" />
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            9-Step stateless customer booking flow orchestrating Pricing, Availability, and Order Lifecycle engines.
          </p>
        </div>
      </div>

      {/* Stepper Header */}
      <BookingStepper currentStep={wizardState.currentStep} onStepClick={goToStep} />

      {stepError && <div className="bg-rose-500/10 border border-rose-500/30 p-3 rounded-xl text-rose-400 text-xs font-bold">{stepError}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Step Workspace */}
        <div className="lg:col-span-2 space-y-4">
          {/* Step 1: Select Primary Service */}
          {wizardState.currentStep === 1 && (
            <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-3">
              <h3 className="text-sm font-bold text-white">Step 1: Select Primary Cleaning Service</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {services.map((s) => (
                  <div
                    key={s.id}
                    onClick={() => updateState({ serviceId: s.id, serviceName: s.name })}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      wizardState.serviceId === s.id
                        ? 'bg-cyan-500/20 border-cyan-500 text-white'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    <div className="font-bold text-sm">{s.name}</div>
                    <div className="text-xs text-zinc-400 mt-1">{s.description}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Select Category */}
          {wizardState.currentStep === 2 && (
            <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-3">
              <h3 className="text-sm font-bold text-white">Step 2: Select Service Category</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {categories.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => updateState({ categoryId: c.id, categoryName: c.name })}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      wizardState.categoryId === c.id
                        ? 'bg-cyan-500/20 border-cyan-500 text-white'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    <div className="font-bold text-sm">{c.name}</div>
                    <div className="text-xs text-zinc-400 mt-1">{c.description}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Select Package */}
          {wizardState.currentStep === 3 && (
            <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-3">
              <h3 className="text-sm font-bold text-white">Step 3: Select Package Offering</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {packages.map((p) => (
                  <div
                    key={p.id}
                    onClick={() =>
                      updateState({
                        packageId: p.id,
                        packageName: p.name,
                        packageBasePrice: p.basePrice,
                      })
                    }
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      wizardState.packageId === p.id
                        ? 'bg-cyan-500/20 border-cyan-500 text-white'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="font-bold text-sm">{p.name}</div>
                      <span className="font-mono text-emerald-400 font-bold">₹{p.basePrice}</span>
                    </div>
                    <div className="text-xs text-zinc-400 mt-1">{p.description}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Dynamic Attributes */}
          {wizardState.currentStep === 4 && (
            <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-3">
              <h3 className="text-sm font-bold text-white">Step 4: Dynamic Attributes & Add-ons</h3>
              <AppSelect
                label="Bedroom Configuration"
                options={[
                  { label: '2BHK Apartment (+₹500)', value: '500' },
                  { label: '3BHK Apartment (+₹1000)', value: '1000' },
                ]}
                onChange={(e) =>
                  updateState({
                    selectedAttributes: { ...wizardState.selectedAttributes, bedroom: Number(e.target.value) },
                  })
                }
              />
            </div>
          )}

          {/* Step 5: Select Date */}
          {wizardState.currentStep === 5 && (
            <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-3">
              <h3 className="text-sm font-bold text-white">Step 5: Select Booking Date</h3>
              <AppInput
                label="Target Date (YYYY-MM-DD)"
                value={wizardState.bookingDate || '2026-08-10'}
                onChange={(e) => updateState({ bookingDate: e.target.value })}
              />
            </div>
          )}

          {/* Step 6: Select Time Slot */}
          {wizardState.currentStep === 6 && (
            <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-3">
              <h3 className="text-sm font-bold text-white">Step 6: Select Available Time Slot</h3>
              <div className="grid grid-cols-2 gap-3">
                {['09:00 AM', '11:30 AM', '02:30 PM', '05:00 PM'].map((slot) => (
                  <button
                    key={slot}
                    onClick={() => updateState({ selectedSlotTime: slot })}
                    className={`p-3 rounded-xl border text-xs font-mono font-bold transition-all ${
                      wizardState.selectedSlotTime === slot
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 7: Customer Details */}
          {wizardState.currentStep === 7 && (
            <GuestInformation
              guest={wizardState.guestDetails}
              onChange={(updates) =>
                updateState({ guestDetails: { ...wizardState.guestDetails, ...updates } })
              }
            />
          )}

          {/* Step 8: Booking Review */}
          {wizardState.currentStep === 8 && <BookingReview state={wizardState} />}

          {/* Step 9: Payment & Submit */}
          {wizardState.currentStep === 9 && (
            <div className="space-y-4">
              <PaymentSummary state={wizardState} />
              {submitError && <p className="text-xs text-rose-400">{submitError}</p>}
              <AppButton
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => submitOrder(wizardState)}
                isLoading={isSubmitting}
              >
                🔒 Confirm & Pay Required Deposit
              </AppButton>
            </div>
          )}

          {/* Navigation Bar */}
          <div className="flex justify-between border-t border-zinc-800 pt-4">
            <AppButton variant="secondary" size="sm" onClick={prevStep} disabled={wizardState.currentStep === 1}>
              ← Back
            </AppButton>
            {wizardState.currentStep < 9 && (
              <AppButton variant="primary" size="sm" onClick={nextStep}>
                Next Step →
              </AppButton>
            )}
          </div>
        </div>

        {/* Live Booking Summary Sidebar */}
        <div>
          <BookingSummary state={wizardState} />
        </div>
      </div>
    </div>
  );
};
