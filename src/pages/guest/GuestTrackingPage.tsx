import React from 'react';
import { useOrderLookup } from '../../hooks/guest/useOrderLookup';
import { OrderLookupForm } from './OrderLookupForm';
import { BookingTimeline } from './BookingTimeline';
import { BookingStatusCard } from './BookingStatusCard';
import { PaymentSummaryCard } from './PaymentSummaryCard';
import { AssignedTeamCard } from './AssignedTeamCard';
import { SupportCard } from './SupportCard';
import { AppButton } from '../../components/primitives/AppButton';
import { HealthIndicator } from '../../components/health/HealthIndicator';

export const GuestTrackingPage: React.FC = () => {
  const { trackingDetails, isLoading, error, lookupOrder, resetLookup } = useOrderLookup();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4 max-w-5xl mx-auto">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-white tracking-wide">NEXDOOR Guest Order Tracking Portal</h1>
            <HealthIndicator status="Healthy" label="Passwordless Guest Model Active" />
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Real-time appointment & crew progress tracking without password or OTP login requirement.
          </p>
        </div>

        {trackingDetails && (
          <AppButton variant="secondary" size="sm" onClick={resetLookup}>
            🔍 Search Another Order
          </AppButton>
        )}
      </div>

      {!trackingDetails ? (
        <OrderLookupForm onLookup={lookupOrder} isLoading={isLoading} error={error} />
      ) : (
        <div className="max-w-5xl mx-auto space-y-6">
          <BookingTimeline currentStatus={trackingDetails.currentStatus} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <BookingStatusCard details={trackingDetails} />
              <AssignedTeamCard details={trackingDetails} />
            </div>

            <div className="space-y-6">
              <PaymentSummaryCard details={trackingDetails} />
              <SupportCard />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
