import React from 'react';
import type { BookingWizardState } from '../../types/booking.types';

export interface PaymentSummaryProps {
  state: BookingWizardState;
}

export const PaymentSummary: React.FC<PaymentSummaryProps> = ({ state }) => {
  const result = state.pricingResult;

  return (
    <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-4">
      <h3 className="text-sm font-bold text-white flex items-center gap-2">
        <span>💳</span> Payment & Booking Deposit Breakdown
      </h3>

      {result && (
        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-3 font-mono text-xs">
          <div className="flex justify-between text-zinc-400">
            <span>Grand Total:</span>
            <span className="text-zinc-200 font-bold">₹{result.grandTotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-amber-400 border-t border-zinc-800 pt-2 text-sm">
            <span>Required Initial Deposit (20%):</span>
            <span className="font-bold">₹{result.depositRequired.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-zinc-400">
            <span>Balance Due Upon Completion:</span>
            <span>₹{result.balanceDue.toLocaleString()}</span>
          </div>
        </div>
      )}
    </div>
  );
};
