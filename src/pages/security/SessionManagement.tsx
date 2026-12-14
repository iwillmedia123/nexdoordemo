import React from 'react';
import type { UserSession } from '../../types/security.types';

interface SessionManagementProps {
  sessions: UserSession[];
  onTerminateSession: (sessionId: string) => void;
}

export const SessionManagement: React.FC<SessionManagementProps> = ({ sessions, onTerminateSession }) => {
  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>🖥️</span> Active Admin Session Governance
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Monitor active user sessions, device footprints, IP locations, and force-logout suspicious sessions.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {sessions.map((sess) => (
          <div key={sess.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${sess.status === 'ACTIVE' ? 'bg-emerald-400' : 'bg-rose-500'}`} />
                <span className="font-bold text-sm text-white">{sess.userEmail}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {sess.userRole}
                </span>
                {sess.mfaVerified && (
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                    MFA Verified
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4 text-xs text-zinc-400">
                <span>Device: <strong className="text-zinc-200">{sess.deviceType}</strong></span>
                <span>IP: <strong className="text-zinc-200 font-mono">{sess.ipAddress}</strong></span>
                <span>Location: <strong className="text-zinc-200">{sess.location}</strong></span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right text-[11px] text-zinc-500 font-mono">
                <div>Last active: {new Date(sess.lastActiveTime).toLocaleTimeString()}</div>
              </div>

              {sess.status === 'ACTIVE' && (
                <button
                  onClick={() => onTerminateSession(sess.id)}
                  className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-lg text-xs font-bold transition"
                >
                  Force Logout
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
