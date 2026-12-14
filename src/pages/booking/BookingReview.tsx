import React from 'react';
import type { BookingWizardState } from '../../types/booking.types';

export interface BookingReviewProps {
  state: BookingWizardState;
}

export const BookingReview: React.FC<BookingReviewProps> = ({ state }) => {
  return (
    <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-4">
      <h3 className="text-sm font-bold text-white flex items-center gap-2">
        <span>🔍</span> Booking Verification Review
      </h3>

      <div className="space-y-3 text-xs">
        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
          <div className="flex justify-between">
            <span className="text-zinc-500">Service:</span>
            <span className="font-bold text-zinc-200">{state.serviceName || 'Full Home Deep Clean'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Category:</span>
            <span className="font-bold text-zinc-200">{state.categoryName || 'Standard Apartment Deep Clean'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Package:</span>
            <span className="font-bold text-zinc-200">{state.packageName || '2BHK Deep Cleaning Essential Package'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Appointment Slot:</span>
            <span className="font-mono text-cyan-400 font-bold">
              {state.bookingDate || '2026-08-10'} at {state.selectedSlotTime || '09:00 AM'}
            </span>
          </div>
        </div>

        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-1">
          <span className="text-zinc-500 font-bold">Guest Contact:</span>
          <p className="text-zinc-200 font-bold">{state.guestDetails.fullName} ({state.guestDetails.phone})</p>
          <p className="text-zinc-400">{state.guestDetails.addressLine}, {state.guestDetails.city} - {state.guestDetails.pincode}</p>
        </div>
      </div>
    </div>
  );
};
