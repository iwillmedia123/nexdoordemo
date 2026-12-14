import React from 'react';
import type { BookingConfig } from '../../types/configuration.types';

interface BookingConfigurationProps {
  config: BookingConfig;
  onChange: (data: Partial<BookingConfig>) => void;
}

export const BookingConfiguration: React.FC<BookingConfigurationProps> = ({ config, onChange }) => {
  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>📅</span> Booking Rules & Window Constraints
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Configure lead times, pending timeouts, booking buffers, and guest checkout options.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Advance Booking Window (Days)</label>
          <input
            type="number"
            value={config.advanceBookingWindowDays}
            onChange={(e) => onChange({ advanceBookingWindowDays: parseInt(e.target.value) || 1 })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Minimum Notice Required (Hours)</label>
          <input
            type="number"
            value={config.minNoticeHours}
            onChange={(e) => onChange({ minNoticeHours: parseInt(e.target.value) || 1 })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Pending Booking Timeout (Minutes)</label>
          <input
            type="number"
            value={config.pendingBookingTimeoutMinutes}
            onChange={(e) => onChange({ pendingBookingTimeoutMinutes: parseInt(e.target.value) || 5 })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Slot Duration (Minutes)</label>
          <input
            type="number"
            value={config.slotDurationMinutes}
            onChange={(e) => onChange({ slotDurationMinutes: parseInt(e.target.value) || 30 })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Between-Slot Buffer (Minutes)</label>
          <input
            type="number"
            value={config.bookingBufferMinutes}
            onChange={(e) => onChange({ bookingBufferMinutes: parseInt(e.target.value) || 0 })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex items-center gap-3 pt-6">
          <input
            type="checkbox"
            id="autoConfirm"
            checked={config.autoConfirmation}
            onChange={(e) => onChange({ autoConfirmation: e.target.checked })}
            className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 text-cyan-500 focus:ring-cyan-500"
          />
          <label htmlFor="autoConfirm" className="text-xs font-semibold text-zinc-200">
            Enable Auto-Confirmation on Payment
          </label>
        </div>
      </div>
    </div>
  );
};
