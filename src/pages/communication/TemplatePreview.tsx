import React from 'react';
import type { NotificationTemplate } from '../../types/communication.types';

interface TemplatePreviewProps {
  template: NotificationTemplate | null;
  onClose: () => void;
}

export const TemplatePreview: React.FC<TemplatePreviewProps> = ({ template, onClose }) => {
  if (!template) return null;

  const samplePayload: Record<string, string> = {
    guest_name: 'Rahul Sharma',
    booking_ref: 'NXD-2026-8801',
    service_name: 'Deep House Cleaning (3BHK)',
    service_date: '2026-08-10',
    time_slot: '09:00 AM - 12:00 PM',
    advance_paid: '₹1,060.82',
    total_amount: '₹5,893.44',
    team_name: 'Cleaning Team Alpha',
    tracking_url: 'https://nexdoor.in/track-order?ref=NXD-2026-8801',
  };

  let renderedBody = template.bodyPattern;
  let renderedSubject = template.subject;

  Object.keys(samplePayload).forEach((k) => {
    const reg = new RegExp(`{{\\s*${k}\\s*}}`, 'g');
    renderedBody = renderedBody.replace(reg, samplePayload[k]);
    if (renderedSubject) renderedSubject = renderedSubject.replace(reg, samplePayload[k]);
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div>
            <h3 className="text-base font-bold text-white">Live Template Output Preview</h3>
            <span className="text-[10px] font-mono text-cyan-400 font-bold">{template.name} ({template.channel})</span>
          </div>
          <button onClick={onClose} className="text-zinc-400 hover:text-white text-xs font-bold px-2 py-1">
            ✕
          </button>
        </div>

        {renderedSubject && (
          <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 space-y-1">
            <span className="text-[10px] font-bold text-zinc-500 uppercase">Rendered Email Subject:</span>
            <div className="text-xs font-bold text-white">{renderedSubject}</div>
          </div>
        )}

        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
          <span className="text-[10px] font-bold text-zinc-500 uppercase">Rendered Body Output:</span>
          <div className="text-xs font-mono text-cyan-300 whitespace-pre-wrap leading-relaxed">{renderedBody}</div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-cyan-500 text-zinc-950 text-xs font-bold rounded-lg hover:bg-cyan-400 transition"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
};
