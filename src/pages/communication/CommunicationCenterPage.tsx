import React, { useState } from 'react';
import { useCommunication } from '../../hooks/communication/useCommunication';
import { useTemplates } from '../../hooks/communication/useTemplates';
import { useDeliveries } from '../../hooks/communication/useDeliveries';
import { useChannels } from '../../hooks/communication/useChannels';

import { CommunicationDashboard } from './CommunicationDashboard';
import { NotificationTemplates } from './NotificationTemplates';
import { DeliveryQueue } from './DeliveryQueue';
import { DeliveryHistory } from './DeliveryHistory';
import { ChannelManagement } from './ChannelManagement';
import { TemplatePreview } from './TemplatePreview';
import { CommunicationHealth } from './CommunicationHealth';
import type { NotificationTemplate } from '../../types/communication.types';

export type CommunicationTab = 'dashboard' | 'templates' | 'queue' | 'history' | 'channels' | 'health';

export const CommunicationCenterPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CommunicationTab>('dashboard');
  const [previewTemplate, setPreviewTemplate] = useState<NotificationTemplate | null>(null);

  const { metrics, isLoading } = useCommunication();
  const { templates, createTemplate } = useTemplates();
  const { history, queue } = useDeliveries();
  const { providers, updateHealth } = useChannels();

  if (isLoading) {
    return (
      <div className="flex-1 min-h-[400px] flex items-center justify-center bg-zinc-950">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-cyan-500 border-t-transparent" />
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
            Loading Communication Orchestration Engine...
          </span>
        </div>
      </div>
    );
  }

  const tabs: { id: CommunicationTab; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'Communication BI', icon: '📢' },
    { id: 'templates', label: 'Templates', icon: '📝' },
    { id: 'queue', label: 'Delivery Queue', icon: '⏳' },
    { id: 'history', label: 'Delivery History', icon: '📜' },
    { id: 'channels', label: 'Channel Drivers', icon: '📡' },
    { id: 'health', label: 'Engine Health', icon: '🩺' },
  ];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-5">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-black tracking-tight text-white">Enterprise Communication Center</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              EVENT ENGINE v2.4 (FROZEN)
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Single communication orchestration engine for platform business events, multi-channel templates, priority delivery queueing, and provider health.
          </p>
        </div>
      </div>

      {/* Tabs */}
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
        {activeTab === 'dashboard' && <CommunicationDashboard metrics={metrics} />}
        {activeTab === 'templates' && (
          <NotificationTemplates
            templates={templates}
            onCreateTemplate={createTemplate}
            onPreviewTemplate={(tpl) => setPreviewTemplate(tpl)}
          />
        )}
        {activeTab === 'queue' && <DeliveryQueue queue={queue} />}
        {activeTab === 'history' && <DeliveryHistory history={history} />}
        {activeTab === 'channels' && <ChannelManagement providers={providers} onUpdateHealth={updateHealth} />}
        {activeTab === 'health' && <CommunicationHealth providers={providers} />}
      </div>

      {/* Template Preview Modal */}
      {previewTemplate && (
        <TemplatePreview template={previewTemplate} onClose={() => setPreviewTemplate(null)} />
      )}
    </div>
  );
};
