import React from 'react';
import type { ChannelProviderConfig, ProviderHealthStatus } from '../../types/communication.types';

interface ChannelManagementProps {
  providers: ChannelProviderConfig[];
  onUpdateHealth: (providerId: string, status: ProviderHealthStatus) => void;
}

export const ChannelManagement: React.FC<ChannelManagementProps> = ({ providers, onUpdateHealth }) => {
  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>📡</span> Vendor-Agnostic Channel Provider Drivers
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Monitor driver health statuses, average delivery latencies, and 24h success rates across abstracted providers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {providers.map((prov) => (
          <div key={prov.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                  {prov.channel}
                </span>
                <h4 className="text-sm font-bold text-white">{prov.providerName}</h4>
              </div>

              <span
                className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                  prov.status === 'HEALTHY'
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    : prov.status === 'DEGRADED'
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                }`}
              >
                {prov.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-zinc-950 p-3 rounded-xl border border-zinc-800">
              <div>
                <span className="text-zinc-500 font-semibold block">Avg Latency</span>
                <span className="text-sm font-bold text-cyan-300 font-mono">{prov.latencyMs} ms</span>
              </div>

              <div>
                <span className="text-zinc-500 font-semibold block">24h Success Rate</span>
                <span className="text-sm font-bold text-emerald-400 font-mono">{prov.successRate24h}%</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                onClick={() => onUpdateHealth(prov.id, 'HEALTHY')}
                className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded text-[11px] font-bold hover:bg-emerald-500/20 transition"
              >
                Set Healthy
              </button>
              <button
                onClick={() => onUpdateHealth(prov.id, 'DEGRADED')}
                className="px-2.5 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded text-[11px] font-bold hover:bg-amber-500/20 transition"
              >
                Set Degraded
              </button>
              <button
                onClick={() => onUpdateHealth(prov.id, 'OFFLINE')}
                className="px-2.5 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded text-[11px] font-bold hover:bg-rose-500/20 transition"
              >
                Set Offline
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
