import React, { useState } from 'react';
import type { WebhookRecord } from '../../types/security.types';

interface WebhookManagementProps {
  webhooks: WebhookRecord[];
  onRegisterWebhook: (name: string, endpointUrl: string, subscribedEvents: string[]) => void;
}

export const WebhookManagement: React.FC<WebhookManagementProps> = ({ webhooks, onRegisterWebhook }) => {
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [name, setName] = useState('');
  const [endpointUrl, setEndpointUrl] = useState('');
  const [eventInput, setEventInput] = useState('order.created, order.completed');

  const handleRegister = () => {
    if (!name || !endpointUrl) return;
    const events = eventInput.split(',').map((e) => e.trim()).filter(Boolean);
    onRegisterWebhook(name, endpointUrl, events);
    setShowRegisterModal(false);
    setName('');
    setEndpointUrl('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span>🌐</span> Webhook Subscriptions & Delivery Registry
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            Register endpoints, configure retry backoff policies, secret keys, and audit delivery status.
          </p>
        </div>

        <button
          onClick={() => setShowRegisterModal(true)}
          className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs rounded-lg px-4 py-2 transition"
        >
          + Register Webhook
        </button>
      </div>

      <div className="space-y-3">
        {webhooks.map((wh) => (
          <div key={wh.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-white">{wh.name}</span>
                <span className="text-xs font-mono text-cyan-400 font-semibold">{wh.endpointUrl}</span>
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${
                  wh.status === 'ACTIVE'
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                }`}
              >
                {wh.status}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap text-xs text-zinc-400">
              <span className="font-semibold text-zinc-500">Subscribed Events:</span>
              {wh.subscribedEvents.map((ev) => (
                <span key={ev} className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-950 text-cyan-300 border border-zinc-800">
                  {ev}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-zinc-800/60 text-xs text-zinc-500">
              <span>Secret: <strong className="font-mono text-zinc-400">{wh.secretKey}</strong></span>
              <div className="flex items-center gap-3">
                <span className="text-emerald-400">Success: {wh.successCount}</span>
                <span className="text-rose-400">Failures: {wh.failureCount}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showRegisterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-base font-bold text-white">Register Webhook Endpoint</h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Webhook Name</label>
                <input
                  type="text"
                  placeholder="e.g. ERP System Sync"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-100 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Target Endpoint URL</label>
                <input
                  type="url"
                  placeholder="https://your-domain.com/webhook"
                  value={endpointUrl}
                  onChange={(e) => setEndpointUrl(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-100 font-mono focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Subscribed Events (Comma-separated)</label>
                <input
                  type="text"
                  value={eventInput}
                  onChange={(e) => setEventInput(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-100 font-mono focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowRegisterModal(false)}
                className="px-4 py-2 bg-zinc-800 text-zinc-300 text-xs font-semibold rounded-lg hover:bg-zinc-700 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleRegister}
                disabled={!name || !endpointUrl}
                className="px-4 py-2 bg-cyan-500 text-zinc-950 text-xs font-bold rounded-lg hover:bg-cyan-400 transition disabled:opacity-50"
              >
                Register Webhook
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
