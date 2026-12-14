import React from 'react';
import type { TransitionRecord, AuditLog } from '../../types/order-lifecycle.types';

export interface TransitionHistoryProps {
  transitions: TransitionRecord[];
  auditLogs: AuditLog[];
}

export const TransitionHistory: React.FC<TransitionHistoryProps> = ({ transitions, auditLogs }) => {
  return (
    <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-4">
      <h3 className="text-sm font-bold text-white flex items-center gap-2">
        <span>📜</span> FSM Audit Log & Transition History
      </h3>

      <div className="space-y-2 max-h-60 overflow-y-auto">
        {auditLogs.length === 0 && transitions.length === 0 ? (
          <p className="text-xs text-zinc-500 italic text-center py-4">No audit logs recorded for this order yet.</p>
        ) : (
          auditLogs.map((log) => (
            <div key={log.id} className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 text-xs space-y-1">
              <div className="flex justify-between items-center font-mono">
                <span className="text-cyan-400 font-bold">{log.action}</span>
                <span className="text-zinc-500 text-[10px]">{new Date(log.createdAt).toLocaleTimeString()}</span>
              </div>
              <p className="text-zinc-300">{log.details}</p>
              <div className="text-[10px] text-zinc-500">Performed by: {log.performedBy}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
