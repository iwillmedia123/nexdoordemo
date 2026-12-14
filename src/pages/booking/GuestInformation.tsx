import React from 'react';
import type { GuestDetails } from '../../types/booking.types';
import { AppInput } from '../../components/primitives/AppInput';

export interface GuestInformationProps {
  guest: GuestDetails;
  onChange: (updates: Partial<GuestDetails>) => void;
}

export const GuestInformation: React.FC<GuestInformationProps> = ({ guest, onChange }) => {
  return (
    <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-4">
      <div>
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <span>👤</span> Guest Contact & Location Details
        </h3>
        <p className="text-xs text-zinc-400 mt-0.5">
          Fast guest checkout model. No password or OTP required.
        </p>
      </div>

      <div className="space-y-3">
        <AppInput
          label="Full Name"
          placeholder="e.g. Aditya Sharma"
          value={guest.fullName}
          onChange={(e) => onChange({ fullName: e.target.value })}
        />

        <div className="grid grid-cols-2 gap-3">
          <AppInput
            label="Phone Number"
            placeholder="e.g. 9876543210"
            value={guest.phone}
            onChange={(e) => onChange({ phone: e.target.value })}
          />
          <AppInput
            label="Email Address"
            placeholder="e.g. aditya@example.com"
            value={guest.email}
            onChange={(e) => onChange({ email: e.target.value })}
          />
        </div>

        <AppInput
          label="Service Address Line"
          placeholder="e.g. Flat 402, Green Acres Heights, Indiranagar"
          value={guest.addressLine}
          onChange={(e) => onChange({ addressLine: e.target.value })}
        />

        <div className="grid grid-cols-2 gap-3">
          <AppInput
            label="City"
            placeholder="e.g. Bengaluru"
            value={guest.city}
            onChange={(e) => onChange({ city: e.target.value })}
          />
          <AppInput
            label="Pincode"
            placeholder="e.g. 560038"
            value={guest.pincode}
            onChange={(e) => onChange({ pincode: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
};
