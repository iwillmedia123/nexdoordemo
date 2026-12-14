import React from 'react';
import type { GuestTrackingDetails } from '../../types/guest-tracking.types';

export interface AssignedTeamCardProps {
  details: GuestTrackingDetails;
}

export const AssignedTeamCard: React.FC<AssignedTeamCardProps> = ({ details }) => {
  return (
    <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-3">
      <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
        <span>🧹</span> Assigned Service Crew
      </h3>

      <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2 text-xs">
        <div className="flex justify-between items-center">
          <span className="text-zinc-500">Crew Name:</span>
          <span className="font-bold text-emerald-400">{details.assignedTeam || 'Team Assignment In Progress'}</span>
        </div>
        {details.estimatedArrival && (
          <div className="flex justify-between items-center">
            <span className="text-zinc-500">Estimated Crew Arrival:</span>
            <span className="font-mono text-cyan-400 font-bold">{details.estimatedArrival}</span>
          </div>
        )}
      </div>
    </div>
  );
};
