import React from 'react';
import type { OperationsQueueItem } from '../../types/operations.types';
import { StatusBadge } from '../../components/composites/StatusBadge';
import { SLAIndicator } from './SLAIndicator';
import { AppButton } from '../../components/primitives/AppButton';

export interface OperationsQueueProps {
  items: OperationsQueueItem[];
  onSelectOrder: (item: OperationsQueueItem) => void;
  onQuickAssign: (orderId: string) => void;
}

export const OperationsQueue: React.FC<OperationsQueueProps> = ({ items, onSelectOrder, onQuickAssign }) => {
  return (
    <div className="bg-zinc-900/60 p-4 rounded-2xl border border-zinc-800 space-y-3">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider">Live Operations Queue</h3>
        <span className="text-[10px] text-zinc-400">{items.length} Active Orders</span>
      </div>

      <div className="space-y-2.5">
        {items.map((item) => (
          <div
            key={item.orderId}
            onClick={() => onSelectOrder(item)}
            className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800 hover:border-cyan-500/50 cursor-pointer transition-all space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-cyan-400 font-bold text-xs">{item.trackingId}</span>
              <SLAIndicator isWarning={item.isSlaWarning} minutesRemaining={item.slaMinutesRemaining} />
            </div>

            <div>
              <h4 className="font-bold text-zinc-100 text-xs">{item.customerName}</h4>
              <p className="text-[11px] text-zinc-400">{item.serviceName}</p>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-800/80 pt-2 text-[11px]">
              <StatusBadge status="ACTIVE" />
              {!item.assignedTeam ? (
                <AppButton
                  variant="primary"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onQuickAssign(item.orderId);
                  }}
                >
                  ⚡ Assign Crew
                </AppButton>
              ) : (
                <span className="font-bold text-emerald-400">{item.assignedTeam}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
