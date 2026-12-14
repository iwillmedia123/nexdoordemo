import React, { useState } from 'react';
import { useSecurity } from '../../hooks/security/useSecurity';
import { useRoles } from '../../hooks/security/useRoles';
import { usePermissions } from '../../hooks/security/usePermissions';
import { useAuditLogs } from '../../hooks/security/useAuditLogs';
import { useSessions } from '../../hooks/security/useSessions';
import { useApiKeys } from '../../hooks/security/useApiKeys';

import { SecurityDashboard } from './SecurityDashboard';
import { RoleManagement } from './RoleManagement';
import { PermissionMatrix } from './PermissionMatrix';
import { AuditLogs } from './AuditLogs';
import { SessionManagement } from './SessionManagement';
import { ApiKeyManagement } from './ApiKeyManagement';
import { WebhookManagement } from './WebhookManagement';
import { ComplianceCenter } from './ComplianceCenter';

export type SecurityTab =
  | 'dashboard'
  | 'roles'
  | 'matrix'
  | 'audit'
  | 'sessions'
  | 'apikeys'
  | 'webhooks'
  | 'compliance';

export const SecurityCenterPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SecurityTab>('dashboard');

  const { metrics, policy, complianceItems, isLoading: securityLoading } = useSecurity();
  const { roles, createRole } = useRoles();
  const { matrix, updatePermission } = usePermissions();
  const { logs, selectedDomain, setSelectedDomain } = useAuditLogs();
  const { sessions, terminateSession } = useSessions();
  const { apiKeys, webhooks, generateApiKey, revokeApiKey, registerWebhook } = useApiKeys();

  if (securityLoading) {
    return (
      <div className="flex-1 min-h-[400px] flex items-center justify-center bg-zinc-950">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-cyan-500 border-t-transparent" />
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
            Loading Security Governance Engine...
          </span>
        </div>
      </div>
    );
  }

  const tabs: { id: SecurityTab; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'Security Dashboard', icon: '🛡️' },
    { id: 'roles', label: 'Roles & Hierarchy', icon: '👥' },
    { id: 'matrix', label: 'Permission Matrix', icon: '🔐' },
    { id: 'audit', label: 'Audit Trail', icon: '📜' },
    { id: 'sessions', label: 'Active Sessions', icon: '🖥️' },
    { id: 'apikeys', label: 'API Keys', icon: '🔑' },
    { id: 'webhooks', label: 'Webhooks', icon: '🌐' },
    { id: 'compliance', label: 'Compliance', icon: '📋' },
  ];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-5">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-black tracking-tight text-white">Security & Governance Center</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              RBAC v2.4 (FROZEN)
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Single Source of Truth for identity access governance, RBAC matrix, sessions, audit logging & API keys.
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-zinc-800 pb-1">
        {tabs.map((t) => {
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition border whitespace-nowrap ${
                isActive
                  ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30 shadow-lg shadow-cyan-500/5'
                  : 'bg-zinc-900/50 hover:bg-zinc-900 text-zinc-400 border-transparent'
              }`}
            >
              <span>{t.icon}</span>
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tab Panel */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
        {activeTab === 'dashboard' && <SecurityDashboard metrics={metrics} policy={policy} />}
        {activeTab === 'roles' && <RoleManagement roles={roles} onCreateRole={createRole} />}
        {activeTab === 'matrix' && <PermissionMatrix matrix={matrix} onUpdatePermission={updatePermission} />}
        {activeTab === 'audit' && (
          <AuditLogs logs={logs} selectedDomain={selectedDomain} onSelectDomain={setSelectedDomain} />
        )}
        {activeTab === 'sessions' && (
          <SessionManagement sessions={sessions} onTerminateSession={terminateSession} />
        )}
        {activeTab === 'apikeys' && (
          <ApiKeyManagement keys={apiKeys} onGenerateKey={generateApiKey} onRevokeKey={revokeApiKey} />
        )}
        {activeTab === 'webhooks' && (
          <WebhookManagement webhooks={webhooks} onRegisterWebhook={registerWebhook} />
        )}
        {activeTab === 'compliance' && <ComplianceCenter items={complianceItems} />}
      </div>
    </div>
  );
};
