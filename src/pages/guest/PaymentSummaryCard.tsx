import React from 'react';
import type { GuestTrackingDetails } from '../../types/guest-tracking.types';

export interface PaymentSummaryCardProps {
  details: GuestTrackingDetails;
}

export const PaymentSummaryCard: React.FC<PaymentSummaryCardProps> = ({ details }) => {
  return (
    <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-3">
      <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
        <span>💳</span> Payment Status Breakdown
      </h3>

      <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2 text-xs font-mono">
        <div className="flex justify-between text-zinc-400">
          <span>Grand Total Amount:</span>
          <span className="text-zinc-200 font-bold">₹{details.totalAmount.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-emerald-400">
          <span>Advance Deposit Paid:</span>
          <span className="font-bold">₹{details.depositPaid.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-amber-400 border-t border-zinc-800 pt-2 font-bold text-sm">
          <span>Balance Due Upon Completion:</span>
          <span>₹{details.balanceDue.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};
