import React from 'react';
import type { AvailabilityConfig } from '../../types/configuration.types';

interface AvailabilityConfigurationProps {
  config: AvailabilityConfig;
  onChange: (data: Partial<AvailabilityConfig>) => void;
}

export const AvailabilityConfiguration: React.FC<AvailabilityConfigurationProps> = ({ config, onChange }) => {
  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>⏰</span> Availability & Capacity Settings
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Configure daily max capacity, concurrent bookings limit, and holiday surcharge behaviors.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Max Daily Booking Capacity</label>
          <input
            type="number"
            value={config.maxDailyCapacity}
            onChange={(e) => onChange({ maxDailyCapacity: parseInt(e.target.value) || 1 })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Max Concurrent Team Slots</label>
          <input
            type="number"
            value={config.maxConcurrentBookings}
            onChange={(e) => onChange({ maxConcurrentBookings: parseInt(e.target.value) || 1 })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Holiday Behavior Strategy</label>
          <select
            value={config.holidayBehavior}
            onChange={(e) => onChange({ holidayBehavior: e.target.value as any })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          >
            <option value="SURCHARGE">Holiday Surcharge Rate (+25%)</option>
            <option value="BLOCKED">Completely Blocked (No Bookings)</option>
            <option value="STANDARD">Standard Pricing & Availability</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Slot Buffer Minutes</label>
          <input
            type="number"
            value={config.slotBufferMinutes}
            onChange={(e) => onChange({ slotBufferMinutes: parseInt(e.target.value) || 0 })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>
    </div>
  );
};
