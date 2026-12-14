import React from 'react';
import type { CommunicationMessage } from '../../types/communication.types';

interface DeliveryQueueProps {
  queue: CommunicationMessage[];
}

export const DeliveryQueue: React.FC<DeliveryQueueProps> = ({ queue }) => {
  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>⏳</span> Priority Delivery Queue Monitor
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Real-time visibility into queued messages, priority sorting, retry status, and worker processing state.
        </p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-zinc-950 border-b border-zinc-800 text-zinc-400 uppercase tracking-wider text-[10px]">
                <th className="p-3.5 font-bold">Queued At</th>
                <th className="p-3.5 font-bold">Event & Channel</th>
                <th className="p-3.5 font-bold">Recipient</th>
                <th className="p-3.5 font-bold">Priority</th>
                <th className="p-3.5 font-bold">Status</th>
                <th className="p-3.5 font-bold">Retries</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {queue.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-zinc-500 font-medium">
                    Priority Queue is Empty. All dispatched notifications processed cleanly.
                  </td>
                </tr>
              ) : (
                queue.map((msg) => (
                  <tr key={msg.id} className="hover:bg-zinc-800/30 transition">
                    <td className="p-3.5 font-mono text-[11px] text-zinc-500">
                      {new Date(msg.queuedAt).toLocaleTimeString()}
                    </td>
                    <td className="p-3.5">
                      <div className="font-bold text-zinc-200 font-mono text-[11px]">{msg.eventCode}</div>
                      <span className="text-[10px] font-bold text-cyan-400 font-mono">{msg.channel}</span>
                    </td>
                    <td className="p-3.5 font-mono text-zinc-300">{msg.recipient}</td>
                    <td className="p-3.5">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          msg.priority === 'HIGH' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-zinc-800 text-zinc-300'
                        }`}
                      >
                        {msg.priority}
                      </span>
                    </td>
                    <td className="p-3.5">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase">
                        {msg.status}
                      </span>
                    </td>
                    <td className="p-3.5 font-mono text-zinc-400">{msg.retryCount} / {msg.maxRetries}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
