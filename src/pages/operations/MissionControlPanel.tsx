import React from 'react';
import type { OperationsMetrics } from '../../types/operations.types';

export interface MissionControlPanelProps {
  metrics: OperationsMetrics;
}

export const MissionControlPanel: React.FC<MissionControlPanelProps> = ({ metrics }) => {
  return (
    <div className="bg-zinc-900/60 p-4 rounded-2xl border border-zinc-800 space-y-3">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
        <h3 className="text-xs font-bold text-white flex items-center gap-2">
          <span>🚨</span> Mission Control Alerts & Warnings
        </h3>
        <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/20">
          OPERATIONAL SLA
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
          <span className="text-zinc-500 block text-[10px]">Unassigned Orders</span>
          <span className="font-bold text-amber-400 text-lg">{metrics.ordersAwaitingAssignmentCount}</span>
        </div>
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
          <span className="text-zinc-500 block text-[10px]">SLA Warnings</span>
          <span className="font-bold text-rose-400 text-lg">{metrics.slaWarningCount}</span>
        </div>
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
          <span className="text-zinc-500 block text-[10px]">Orders In Progress</span>
          <span className="font-bold text-cyan-400 text-lg">{metrics.ordersInProgressCount}</span>
        </div>
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
          <span className="text-zinc-500 block text-[10px]">Available Crews</span>
          <span className="font-bold text-emerald-400 text-lg">{metrics.teamsAvailableCount}</span>
        </div>
      </div>
    </div>
  );
};
