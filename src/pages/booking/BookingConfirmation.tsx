import React from 'react';
import type { BookingSnapshot } from '../../types/booking.types';
import { StatusBadge } from '../../components/composites/StatusBadge';
import { AppButton } from '../../components/primitives/AppButton';
import { useNavigate } from 'react-router-dom';

export interface BookingConfirmationProps {
  snapshot: BookingSnapshot;
}

export const BookingConfirmation: React.FC<BookingConfirmationProps> = ({ snapshot }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-zinc-900/80 p-6 rounded-2xl border border-emerald-500/30 text-center space-y-4">
      <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-2xl">
        ✓
      </div>

      <div>
        <h2 className="text-lg font-bold text-white">Booking Order Confirmed!</h2>
        <p className="text-xs text-zinc-400 mt-1">
          Your cleaning service appointment has been scheduled with passwordless guest checkout.
        </p>
      </div>

      <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2 text-xs font-mono text-left max-w-md mx-auto">
        <div className="flex justify-between">
          <span className="text-zinc-500">Tracking Reference ID:</span>
          <span className="font-bold text-cyan-400">{snapshot.trackingId}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-500">Booking Status:</span>
          <StatusBadge status="ACTIVE" />
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-500">Deposit Paid:</span>
          <span className="text-emerald-400 font-bold">₹{snapshot.pricingResult.depositRequired.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-500">Balance Due on Service:</span>
          <span className="text-amber-400 font-bold">₹{snapshot.pricingResult.balanceDue.toLocaleString()}</span>
        </div>
      </div>

      <div className="flex justify-center gap-3 pt-2">
        <AppButton variant="secondary" onClick={() => navigate('/track-order')}>
          📱 Track Order Online
        </AppButton>
        <AppButton variant="primary" onClick={() => window.location.reload()}>
          ➕ Create Another Booking
        </AppButton>
      </div>
    </div>
  );
};
