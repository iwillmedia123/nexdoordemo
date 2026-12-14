import React from 'react';
import type { BookingWizardState } from '../../types/booking.types';

export interface BookingSummaryProps {
  state: BookingWizardState;
}

export const BookingSummary: React.FC<BookingSummaryProps> = ({ state }) => {
  const result = state.pricingResult;

  return (
    <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-4">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <span>🛒</span> Live Booking Summary
        </h3>
        <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/20">
          REAL-TIME PIPELINE
        </span>
      </div>

      <div className="space-y-2.5 text-xs font-mono">
        <div className="flex justify-between text-zinc-400">
          <span>Service:</span>
          <span className="text-zinc-200 font-bold">{state.serviceName || 'Full Home Deep Clean'}</span>
        </div>
        <div className="flex justify-between text-zinc-400">
          <span>Package Base Price:</span>
          <span className="text-zinc-200">₹{state.packageBasePrice.toLocaleString()}</span>
        </div>

        {result && (
          <>
            <div className="flex justify-between text-zinc-400">
              <span>Attributes Total:</span>
              <span className="text-emerald-400">+₹{result.attributeTotal.toLocaleString()}</span>
            </div>

            {result.couponDiscount > 0 && (
              <div className="flex justify-between text-rose-400">
                <span>Coupon ({result.appliedCouponCode}):</span>
                <span>-₹{result.couponDiscount.toLocaleString()}</span>
              </div>
            )}

            <div className="flex justify-between text-zinc-400">
              <span>GST Tax (18%):</span>
              <span>+₹{result.taxAmount.toLocaleString()}</span>
            </div>

            <div className="flex justify-between text-cyan-400 font-bold text-sm border-t border-b border-zinc-800 py-2">
              <span>Grand Total:</span>
              <span>₹{result.grandTotal.toLocaleString()}</span>
            </div>

            <div className="flex justify-between text-amber-400 pt-1">
              <span>Deposit Required (20%):</span>
              <span className="font-bold">₹{result.depositRequired.toLocaleString()}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
