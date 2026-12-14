import React from 'react';
import type { OperationsQueueItem } from '../../types/operations.types';
import { DrawerPanel } from '../../components/drawer/DrawerPanel';
import { StatusBadge } from '../../components/composites/StatusBadge';
import { AppButton } from '../../components/primitives/AppButton';

export interface OrderDetailsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  order: OperationsQueueItem | null;
  onAssignTeam: (orderId: string, teamName: string) => void;
}

export const OrderDetailsDrawer: React.FC<OrderDetailsDrawerProps> = ({
  isOpen,
  onClose,
  order,
  onAssignTeam,
}) => {
  if (!order) return null;

  return (
    <DrawerPanel
      isOpen={isOpen}
      onClose={onClose}
      title={`Order ${order.trackingId}`}
      subtitle={`Customer: ${order.customerName}`}
      mode="view"
      footerActions={
        !order.assignedTeam && (
          <AppButton
            variant="primary"
            size="sm"
            onClick={() => {
              onAssignTeam(order.orderId, 'Alpha Mobile Crew');
              onClose();
            }}
          >
            Assign Alpha Mobile Crew
          </AppButton>
        )
      }
    >
      <div className="space-y-4 text-xs">
        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
          <div className="flex justify-between">
            <span className="text-zinc-500">Service Offering:</span>
            <span className="font-bold text-zinc-200">{order.serviceName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Package:</span>
            <span className="font-bold text-zinc-200">{order.packageName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Current FSM Status:</span>
            <StatusBadge status="ACTIVE" />
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Scheduled Time:</span>
            <span className="font-mono text-cyan-400 font-bold">
              {order.scheduledDate} at {order.scheduledSlotTime}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Assigned Team:</span>
            <span className="font-bold text-emerald-400">{order.assignedTeam || 'Unassigned'}</span>
          </div>
        </div>
      </div>
    </DrawerPanel>
  );
};
