import React from 'react';
import type { ConfigNotificationTemplate } from '../../types/configuration.types';

interface NotificationTemplatesProps {
  templates: ConfigNotificationTemplate[];
  onChange: (template: ConfigNotificationTemplate) => void;
}

export const NotificationTemplates: React.FC<NotificationTemplatesProps> = ({ templates, onChange }) => {
  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>📢</span> Notification Message Templates
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Manage dynamic templates for WhatsApp, SMS, and Email customer updates across order lifecycle stages.
        </p>
      </div>

      <div className="space-y-4">
        {templates.map((tpl) => (
          <div key={tpl.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {tpl.channel}
                </span>
                <span className="font-semibold text-sm text-zinc-100">{tpl.name}</span>
                <span className="text-xs text-zinc-500 font-mono">({tpl.type})</span>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={tpl.isEnabled}
                  onChange={(e) => onChange({ ...tpl, isEnabled: e.target.checked })}
                  className="h-4 w-4 rounded border-zinc-700 bg-zinc-800 text-cyan-500"
                />
                <span className="text-xs text-zinc-400">{tpl.isEnabled ? 'Active' : 'Disabled'}</span>
              </label>
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1">Subject / Header</label>
              <input
                type="text"
                value={tpl.subject}
                onChange={(e) => onChange({ ...tpl, subject: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1">Body Template</label>
              <textarea
                rows={2}
                value={tpl.bodyTemplate}
                onChange={(e) => onChange({ ...tpl, bodyTemplate: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs font-mono text-zinc-200 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              <span className="text-xs text-zinc-500 font-semibold">Available Variables:</span>
              {tpl.variables.map((v) => (
                <span key={v} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400">
                  {`{${v}}`}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
