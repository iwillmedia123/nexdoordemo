import React, { useState } from 'react';
import type { ApiKeyRecord, ApiKeyScope } from '../../types/security.types';

interface ApiKeyManagementProps {
  keys: ApiKeyRecord[];
  onGenerateKey: (name: string, scope: ApiKeyScope, expirationDays: number) => void;
  onRevokeKey: (keyId: string) => void;
}

export const ApiKeyManagement: React.FC<ApiKeyManagementProps> = ({ keys, onGenerateKey, onRevokeKey }) => {
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [keyName, setKeyName] = useState('');
  const [scope, setScope] = useState<ApiKeyScope>('full_access');
  const [expirationDays, setExpirationDays] = useState(90);

  const handleGenerate = () => {
    if (!keyName) return;
    onGenerateKey(keyName, scope, expirationDays);
    setShowGenerateModal(false);
    setKeyName('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span>🔑</span> API Key Management & Scope Enforcer
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            Generate, scope, rotate, and revoke system API keys for external integrations and mobile gateways.
          </p>
        </div>

        <button
          onClick={() => setShowGenerateModal(true)}
          className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs rounded-lg px-4 py-2 transition"
        >
          + Generate New API Key
        </button>
      </div>

      <div className="space-y-3">
        {keys.map((key) => (
          <div key={key.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-white">{key.name}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {key.scope}
                </span>
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded border uppercase ${
                    key.status === 'ACTIVE'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                  }`}
                >
                  {key.status}
                </span>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
                <span>Prefix: <strong className="text-cyan-300">{key.keyPrefix}</strong></span>
                <span>Requests: <strong className="text-zinc-200">{key.usageCount.toLocaleString()}</strong></span>
                <span>Expires: <strong className="text-zinc-400">{new Date(key.expirationDate).toLocaleDateString()}</strong></span>
              </div>
            </div>

            {key.status === 'ACTIVE' && (
              <button
                onClick={() => onRevokeKey(key.id)}
                className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-lg text-xs font-bold transition"
              >
                Revoke Key
              </button>
            )}
          </div>
        ))}
      </div>

      {showGenerateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-base font-bold text-white">Generate API Key</h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Key Description Name</label>
                <input
                  type="text"
                  placeholder="e.g. ERP System Connector"
                  value={keyName}
                  onChange={(e) => setKeyName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-100 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Scope Permission Level</label>
                <select
                  value={scope}
                  onChange={(e) => setScope(e.target.value as ApiKeyScope)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-100 focus:outline-none focus:border-cyan-500"
                >
                  <option value="full_access">Full Access Scope</option>
                  <option value="read_only">Read-Only Scope</option>
                  <option value="booking_api">Booking API Scope</option>
                  <option value="webhook_receiver">Webhook Receiver Scope</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Expiration Period (Days)</label>
                <input
                  type="number"
                  value={expirationDays}
                  onChange={(e) => setExpirationDays(parseInt(e.target.value) || 30)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-100 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowGenerateModal(false)}
                className="px-4 py-2 bg-zinc-800 text-zinc-300 text-xs font-semibold rounded-lg hover:bg-zinc-700 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleGenerate}
                disabled={!keyName}
                className="px-4 py-2 bg-cyan-500 text-zinc-950 text-xs font-bold rounded-lg hover:bg-cyan-400 transition disabled:opacity-50"
              >
                Generate Token
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
