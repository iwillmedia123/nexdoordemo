import React from 'react';
import type { ChannelProviderConfig } from '../../types/communication.types';

interface CommunicationHealthProps {
  providers: ChannelProviderConfig[];
}

export const CommunicationHealth: React.FC<CommunicationHealthProps> = ({ providers }) => {
  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>🩺</span> Communication Engine Provider Health Status
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Real-time health monitor inspecting active driver connections, response latencies, and circuit breaker status.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {providers.map((p) => (
          <div key={p.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${p.status === 'HEALTHY' ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'}`} />
                <span className="font-bold text-sm text-white">{p.providerName}</span>
              </div>
              <div className="text-xs text-zinc-400 font-mono">Channel: {p.channel}</div>
            </div>

            <div className="text-right">
              <div className="text-sm font-bold font-mono text-cyan-400">{p.latencyMs} ms</div>
              <div className="text-[10px] font-bold text-emerald-400">{p.successRate24h}% success rate</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
