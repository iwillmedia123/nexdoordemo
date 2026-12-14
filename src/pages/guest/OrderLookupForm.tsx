import React, { useState } from 'react';
import type { GuestLookupInput } from '../../types/guest-tracking.types';
import { AppInput } from '../../components/primitives/AppInput';
import { AppButton } from '../../components/primitives/AppButton';

export interface OrderLookupFormProps {
  onLookup: (input: GuestLookupInput) => void;
  isLoading: boolean;
  error: string | null;
}

export const OrderLookupForm: React.FC<OrderLookupFormProps> = ({ onLookup, isLoading, error }) => {
  const [trackingId, setTrackingId] = useState<string>('NEX-8891-3412');
  const [phoneNumber, setPhoneNumber] = useState<string>('9876543210');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLookup({ trackingId, phoneNumber });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-zinc-900/80 p-6 rounded-2xl border border-zinc-800 space-y-4 max-w-md mx-auto">
      <div>
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <span>📱</span> Guest Booking Lookup
        </h2>
        <p className="text-xs text-zinc-400 mt-1">
          Passwordless guest checkout model. Enter your tracking reference code and phone number.
        </p>
      </div>

      {error && <div className="bg-rose-500/10 border border-rose-500/30 p-3 rounded-xl text-rose-400 text-xs font-bold">{error}</div>}

      <div className="space-y-3">
        <AppInput
          label="Tracking Reference Code"
          placeholder="e.g. NEX-8891-3412"
          value={trackingId}
          onChange={(e) => setTrackingId(e.target.value)}
        />
        <AppInput
          label="Registered Phone Number"
          placeholder="e.g. 9876543210"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
        />
      </div>

      <AppButton variant="primary" size="md" className="w-full" type="submit" isLoading={isLoading}>
        🔍 Track Booking Order Status
      </AppButton>
    </form>
  );
};
