import React from 'react';
import type { SecurityHealthMetrics, SecurityPolicyState } from '../../types/security.types';

interface SecurityDashboardProps {
  metrics: SecurityHealthMetrics | null;
  policy: SecurityPolicyState | null;
}

export const SecurityDashboard: React.FC<SecurityDashboardProps> = ({ metrics, policy }) => {
  if (!metrics || !policy) return null;

  return (
    <div className="space-y-6">
      {/* Security Health Score Banner */}
      <div className="bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-md flex flex-wrap items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
            <h2 className="text-xl font-black text-white">Platform Security Posture: OPTIMAL</h2>
          </div>
          <p className="text-xs text-zinc-400 mt-1 max-w-xl">
            Real-time identity governance, RBAC permission enforcer, domain audit logging, and session monitoring are active.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-zinc-950/80 border border-zinc-800 rounded-xl px-5 py-3">
          <div className="text-right">
            <div className="text-2xl font-black text-cyan-400">{metrics.securityScore}/100</div>
            <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Security Score</div>
          </div>
          <span className="text-3xl">🛡️</span>
        </div>
      </div>

      {/* Security Metrics Overview Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-1">
          <div className="text-xs font-semibold text-zinc-400">Active Admin Sessions</div>
          <div className="text-2xl font-black text-white">{metrics.activeSessionsCount}</div>
          <div className="text-[11px] text-emerald-400 font-semibold">MFA Policy Active</div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-1">
          <div className="text-xs font-semibold text-zinc-400">Failed Logins (24h)</div>
          <div className="text-2xl font-black text-amber-400">{metrics.failedLogins24h}</div>
          <div className="text-[11px] text-zinc-500">Lockout threshold: {policy.failedLoginLockoutThreshold}</div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-1">
          <div className="text-xs font-semibold text-zinc-400">Denied Access Events</div>
          <div className="text-2xl font-black text-rose-400">{metrics.deniedAccessEvents24h}</div>
          <div className="text-[11px] text-rose-400/80">RBAC Policy Enforced</div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-1">
          <div className="text-xs font-semibold text-zinc-400">Active API Keys / Webhooks</div>
          <div className="text-2xl font-black text-cyan-400">{metrics.activeApiKeysCount} / {metrics.activeWebhooksCount}</div>
          <div className="text-[11px] text-zinc-500">All scopes active</div>
        </div>
      </div>

      {/* Security Policy Baseline */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <span>⚙️</span> Centralized Security Policy Rules
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800">
            <span className="text-zinc-500 font-semibold block">Session Timeout</span>
            <span className="text-sm font-bold text-zinc-200">{policy.sessionTimeoutMinutes} Minutes</span>
          </div>

          <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800">
            <span className="text-zinc-500 font-semibold block">Max API Key Lifespan</span>
            <span className="text-sm font-bold text-zinc-200">{policy.apiKeyMaxDurationDays} Days</span>
          </div>

          <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800">
            <span className="text-zinc-500 font-semibold block">Admin MFA Policy</span>
            <span className="text-sm font-bold text-emerald-400">ENFORCED MANDATORY</span>
          </div>
        </div>
      </div>
    </div>
  );
};
