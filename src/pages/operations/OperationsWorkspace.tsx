import React, { useState } from 'react';
import type { OperationsQueueItem, OperationsMetrics } from '../../types/operations.types';
import { OperationsQueue } from './OperationsQueue';
import { MissionControlPanel } from './MissionControlPanel';
import { OrderDetailsDrawer } from './OrderDetailsDrawer';

export interface OperationsWorkspaceProps {
  queueItems: OperationsQueueItem[];
  metrics: OperationsMetrics;
  onAssignTeam: (orderId: string, teamName: string) => void;
}

export const OperationsWorkspace: React.FC<OperationsWorkspaceProps> = ({
  queueItems,
  metrics,
  onAssignTeam,
}) => {
  const [selectedOrder, setSelectedOrder] = useState<OperationsQueueItem | null>(null);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column: Live Queue */}
      <div>
        <OperationsQueue
          items={queueItems}
          onSelectOrder={(item) => setSelectedOrder(item)}
          onQuickAssign={(orderId) => onAssignTeam(orderId, 'Alpha Mobile Crew')}
        />
      </div>

      {/* Center/Right Column: Mission Control & Command Panel */}
      <div className="lg:col-span-2 space-y-6">
        <MissionControlPanel metrics={metrics} />

        <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800 space-y-3">
          <h3 className="text-sm font-bold text-white">Command Center Workspace</h3>
          <p className="text-xs text-zinc-400">
            Select any active order from the Live Queue to inspect FSM progress, assign crew teams, or view real-time SLA remaining metrics.
          </p>
        </div>
      </div>

      <OrderDetailsDrawer
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        order={selectedOrder}
        onAssignTeam={onAssignTeam}
      />
    </div>
  );
};
