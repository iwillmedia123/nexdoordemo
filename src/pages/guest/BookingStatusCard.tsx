import React from 'react';
import type { GuestTrackingDetails } from '../../types/guest-tracking.types';
import { StatusBadge } from '../../components/composites/StatusBadge';

export interface BookingStatusCardProps {
  details: GuestTrackingDetails;
}

export const BookingStatusCard: React.FC<BookingStatusCardProps> = ({ details }) => {
  return (
    <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-3">
      <div className="flex justify-between items-start border-b border-zinc-800 pb-3">
        <div>
          <span className="font-mono text-cyan-400 font-bold text-sm">{details.trackingId}</span>
          <h3 className="text-base font-bold text-white mt-0.5">{details.serviceName}</h3>
          <p className="text-xs text-zinc-400">{details.packageName}</p>
        </div>
        <StatusBadge status="ACTIVE" />
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs font-mono bg-zinc-950 p-3 rounded-xl border border-zinc-800">
        <div>
          <span className="text-zinc-500 block text-[10px]">Scheduled Date</span>
          <span className="text-zinc-200 font-bold">{details.scheduledDate}</span>
        </div>
        <div>
          <span className="text-zinc-500 block text-[10px]">Scheduled Time</span>
          <span className="text-cyan-400 font-bold">{details.scheduledTime}</span>
        </div>
      </div>
    </div>
  );
};
