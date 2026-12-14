import React, { useState } from 'react';
import type { CommunicationMessage } from '../../types/communication.types';

interface DeliveryHistoryProps {
  history: CommunicationMessage[];
}

export const DeliveryHistory: React.FC<DeliveryHistoryProps> = ({ history }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = history.filter(
    (m) =>
      m.recipient.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.eventCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.body.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span>📜</span> Delivery Audit History Stream
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            Historical audit log of dispatched notifications, transmission latencies, and status tracking.
          </p>
        </div>

        <input
          type="text"
          placeholder="Filter event code, recipient, or body content..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-cyan-500 min-w-[240px]"
        />
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-zinc-950 border-b border-zinc-800 text-zinc-400 uppercase tracking-wider text-[10px]">
                <th className="p-3.5 font-bold">Timestamp</th>
                <th className="p-3.5 font-bold">Event & Channel</th>
                <th className="p-3.5 font-bold">Recipient</th>
                <th className="p-3.5 font-bold">Rendered Message Payload</th>
                <th className="p-3.5 font-bold">Latency</th>
                <th className="p-3.5 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filtered.map((msg) => (
                <tr key={msg.id} className="hover:bg-zinc-800/30 transition">
                  <td className="p-3.5 font-mono text-[11px] text-zinc-500">
                    {msg.sentAt ? new Date(msg.sentAt).toLocaleTimeString() : new Date(msg.queuedAt).toLocaleTimeString()}
                  </td>
                  <td className="p-3.5">
                    <div className="font-bold text-zinc-200 font-mono text-[11px]">{msg.eventCode}</div>
                    <span className="text-[10px] font-bold text-cyan-400 font-mono">{msg.channel}</span>
                  </td>
                  <td className="p-3.5 font-mono text-zinc-300">{msg.recipient}</td>
                  <td className="p-3.5 text-zinc-400 max-w-md truncate">{msg.body}</td>
                  <td className="p-3.5 font-mono text-cyan-300 font-semibold">{msg.latencyMs ? `${msg.latencyMs} ms` : '-'}</td>
                  <td className="p-3.5">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase ${
                        msg.status === 'SENT'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : msg.status === 'FAILED'
                          ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}
                    >
                      {msg.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
