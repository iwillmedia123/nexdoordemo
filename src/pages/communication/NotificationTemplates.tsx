import React, { useState } from 'react';
import type { NotificationTemplate, CommunicationEventCode, CommunicationChannel } from '../../types/communication.types';
import { ALL_COMMUNICATION_EVENTS } from '../../constants/communication.constants';

interface NotificationTemplatesProps {
  templates: NotificationTemplate[];
  onCreateTemplate: (
    eventCode: CommunicationEventCode,
    channel: CommunicationChannel,
    name: string,
    bodyPattern: string,
    placeholders: string[],
    subject?: string
  ) => void;
  onPreviewTemplate: (template: NotificationTemplate) => void;
}

export const NotificationTemplates: React.FC<NotificationTemplatesProps> = ({
  templates,
  onCreateTemplate,
  onPreviewTemplate,
}) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [name, setName] = useState('');
  const [eventCode, setEventCode] = useState<CommunicationEventCode>('BOOKING_CONFIRMED');
  const [channel, setChannel] = useState<CommunicationChannel>('WHATSAPP');
  const [subject, setSubject] = useState('');
  const [bodyPattern, setBodyPattern] = useState('');
  const [placeholderInput, setPlaceholderInput] = useState('guest_name, booking_ref, service_name');

  const handleCreate = () => {
    if (!name || !bodyPattern) return;
    const placeholders = placeholderInput.split(',').map((p) => p.trim()).filter(Boolean);
    onCreateTemplate(eventCode, channel, name, bodyPattern, placeholders, subject || undefined);
    setShowCreateModal(false);
    setName('');
    setBodyPattern('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span>📝</span> Multi-Channel Template Registry & Versioning
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            Manage templates, bind event codes, define variable placeholders, and preview rendered output.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs rounded-lg px-4 py-2 transition"
        >
          + Create Notification Template
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((tpl) => (
          <div key={tpl.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {tpl.channel}
                </span>
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                  v{tpl.version} {tpl.status}
                </span>
              </div>

              <h4 className="text-sm font-bold text-white">{tpl.name}</h4>
              <div className="text-[10px] font-mono text-zinc-500">Event: {tpl.eventCode}</div>

              {tpl.subject && (
                <div className="text-xs font-semibold text-zinc-300">Subject: {tpl.subject}</div>
              )}

              <p className="text-xs text-zinc-400 bg-zinc-950 p-3 rounded-xl border border-zinc-800 font-mono line-clamp-3">
                {tpl.bodyPattern}
              </p>
            </div>

            <button
              onClick={() => onPreviewTemplate(tpl)}
              className="w-full mt-2 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold rounded-lg transition"
            >
              Preview Rendered Template
            </button>
          </div>
        ))}
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-base font-bold text-white">Create Notification Template</h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Template Name</label>
                <input
                  type="text"
                  placeholder="e.g. Booking Completed WhatsApp Notice"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-100 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1">Event Code</label>
                  <select
                    value={eventCode}
                    onChange={(e) => setEventCode(e.target.value as CommunicationEventCode)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-2 text-zinc-100 font-mono focus:outline-none focus:border-cyan-500"
                  >
                    {ALL_COMMUNICATION_EVENTS.map((ev) => (
                      <option key={ev} value={ev}>
                        {ev}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-300 font-semibold mb-1">Channel</label>
                  <select
                    value={channel}
                    onChange={(e) => setChannel(e.target.value as CommunicationChannel)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-2 text-zinc-100 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="WHATSAPP">WHATSAPP</option>
                    <option value="EMAIL">EMAIL</option>
                    <option value="SMS">SMS</option>
                    <option value="IN_APP">IN_APP</option>
                    <option value="WEBHOOK">WEBHOOK</option>
                  </select>
                </div>
              </div>

              {channel === 'EMAIL' && (
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1">Email Subject Line</label>
                  <input
                    type="text"
                    placeholder="Subject line with {{variable}}"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              )}

              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Body Pattern Pattern</label>
                <textarea
                  rows={3}
                  placeholder="Hi {{guest_name}}, your booking {{booking_ref}}..."
                  value={bodyPattern}
                  onChange={(e) => setBodyPattern(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-100 font-mono focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Placeholders (Comma-separated)</label>
                <input
                  type="text"
                  value={placeholderInput}
                  onChange={(e) => setPlaceholderInput(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-100 font-mono focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 bg-zinc-800 text-zinc-300 text-xs font-semibold rounded-lg hover:bg-zinc-700 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleCreate}
                disabled={!name || !bodyPattern}
                className="px-4 py-2 bg-cyan-500 text-zinc-950 text-xs font-bold rounded-lg hover:bg-cyan-400 transition disabled:opacity-50"
              >
                Save & Publish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
