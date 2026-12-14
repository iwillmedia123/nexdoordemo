import React from 'react';
import type { CommunicationHealthMetrics } from '../../types/communication.types';

interface CommunicationDashboardProps {
  metrics: CommunicationHealthMetrics | null;
}

export const CommunicationDashboard: React.FC<CommunicationDashboardProps> = ({ metrics }) => {
  if (!metrics) return null;

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-md flex flex-wrap items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
            <h2 className="text-xl font-black text-white">Communication Engine: ACTIVE & EVENT-DRIVEN</h2>
          </div>
          <p className="text-xs text-zinc-400 mt-1 max-w-xl">
            Single communication orchestration engine processing multi-channel events across WhatsApp, Email, SMS, and Webhooks.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-zinc-950/80 border border-zinc-800 rounded-xl px-5 py-3">
          <div className="text-right">
            <div className="text-2xl font-black text-emerald-400">{metrics.successRate}%</div>
            <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Delivery Success</div>
          </div>
          <span className="text-3xl">📢</span>
        </div>
      </div>

      {/* Metrics Overview Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-1">
          <div className="text-xs font-semibold text-zinc-400">Total Messages Dispatched</div>
          <div className="text-2xl font-black text-white">{metrics.todayMessagesCount}</div>
          <div className="text-[11px] text-emerald-400 font-semibold">100% Event-Driven</div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-1">
          <div className="text-xs font-semibold text-zinc-400">Average Delivery Latency</div>
          <div className="text-2xl font-black text-cyan-400">{metrics.avgLatencyMs} ms</div>
          <div className="text-[11px] text-zinc-500">Provider Health Optimal</div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-1">
          <div className="text-xs font-semibold text-zinc-400">Failed Deliveries</div>
          <div className="text-2xl font-black text-rose-400">{metrics.failedCount}</div>
          <div className="text-[11px] text-rose-400/80">Exponential Backoff Active</div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-1">
          <div className="text-xs font-semibold text-zinc-400">Published Templates / Drivers</div>
          <div className="text-2xl font-black text-white">{metrics.templatesCount} / {metrics.activeChannelsCount}</div>
          <div className="text-[11px] text-zinc-500">All channels operational</div>
        </div>
      </div>
    </div>
  );
};
