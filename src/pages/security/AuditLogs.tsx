import React, { useState } from 'react';
import type { AuditLogEntry, AuditDomainCategory } from '../../types/security.types';

interface AuditLogsProps {
  logs: AuditLogEntry[];
  selectedDomain?: AuditDomainCategory;
  onSelectDomain: (domain?: AuditDomainCategory) => void;
}

export const AuditLogs: React.FC<AuditLogsProps> = ({ logs, selectedDomain, onSelectDomain }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const domainCategories: { id: AuditDomainCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'All Domains' },
    { id: 'configuration', label: '⚙️ Configuration' },
    { id: 'security', label: '🛡️ Security' },
    { id: 'authentication', label: '🔑 Authentication' },
    { id: 'authorization', label: '🔐 Authorization' },
    { id: 'booking', label: '📅 Booking' },
    { id: 'pricing', label: '💰 Pricing' },
    { id: 'availability', label: '⏰ Availability' },
    { id: 'communication', label: '📢 Communication' },
    { id: 'api', label: '🔌 API Keys' },
    { id: 'webhook', label: '🌐 Webhooks' },
    { id: 'system', label: '🖥️ System' },
  ];

  const filteredLogs = logs.filter(
    (l) =>
      l.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.targetResource && l.targetResource.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span>📜</span> Domain-Categorized Audit Stream
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            Real-time immutable audit trail logging administrative mutations across 11 security & business domains.
          </p>
        </div>

        <input
          type="text"
          placeholder="Filter actor, action, or resource target..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-cyan-500 min-w-[240px]"
        />
      </div>

      {/* Domain Category Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {domainCategories.map((cat) => {
          const isSelected = (cat.id === 'all' && !selectedDomain) || selectedDomain === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectDomain(cat.id === 'all' ? undefined : (cat.id as AuditDomainCategory))}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap border ${
                isSelected
                  ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Audit Log Stream Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-zinc-950 border-b border-zinc-800 text-zinc-400 uppercase tracking-wider text-[10px]">
                <th className="p-3.5 font-bold">Timestamp</th>
                <th className="p-3.5 font-bold">User & Role</th>
                <th className="p-3.5 font-bold">Domain</th>
                <th className="p-3.5 font-bold">Action</th>
                <th className="p-3.5 font-bold">Resource Target</th>
                <th className="p-3.5 font-bold">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-zinc-800/30 transition">
                  <td className="p-3.5 font-mono text-[11px] text-zinc-500">
                    {new Date(log.timestamp).toLocaleString()}
                  </td>

                  <td className="p-3.5">
                    <div className="font-bold text-zinc-100">{log.user}</div>
                    <span className="text-[10px] font-semibold text-cyan-400 font-mono">{log.userRole}</span>
                  </td>

                  <td className="p-3.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-800 text-zinc-300 border border-zinc-700">
                      {log.domainCategory}
                    </span>
                  </td>

                  <td className="p-3.5 font-mono font-bold text-zinc-200">{log.action}</td>

                  <td className="p-3.5 text-zinc-400">{log.targetResource || '-'}</td>

                  <td className="p-3.5">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase ${
                        log.result === 'SUCCESS'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : log.result === 'DENIED'
                          ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}
                    >
                      {log.result}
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
