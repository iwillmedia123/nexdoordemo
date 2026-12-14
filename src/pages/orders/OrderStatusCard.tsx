import React from 'react';
import type { OrderLifecycleState, OrderStatus } from '../../types/order-lifecycle.types';
import { StatusBadge } from '../../components/composites/StatusBadge';
import { AppButton } from '../../components/primitives/AppButton';
import { ALLOWED_TRANSITIONS } from '../../constants/order-status.constants';

export interface OrderStatusCardProps {
  order: OrderLifecycleState;
  onTransition: (targetStatus: OrderStatus, isForceOverride?: boolean) => void;
  onCollectPayment: () => void;
}

export const OrderStatusCard: React.FC<OrderStatusCardProps> = ({ order, onTransition, onCollectPayment }) => {
  const allowed = ALLOWED_TRANSITIONS[order.currentStatus] || [];

  return (
    <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-4">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
        <div>
          <span className="font-mono text-cyan-400 font-bold text-sm">{order.trackingId}</span>
          <h3 className="text-sm font-bold text-white mt-0.5">{order.customerName}</h3>
        </div>
        <StatusBadge status={order.currentStatus === 'CONFIRMED' || order.currentStatus === 'SERVICE_COMPLETED' ? 'ACTIVE' : 'INACTIVE'} />
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs font-mono bg-zinc-950 p-3 rounded-xl border border-zinc-800">
        <div>
          <span className="text-zinc-500 block text-[10px]">Grand Total</span>
          <span className="text-zinc-200 font-bold">₹{order.totalAmount.toLocaleString()}</span>
        </div>
        <div>
          <span className="text-zinc-500 block text-[10px]">Deposit Paid</span>
          <span className="text-emerald-400 font-bold">₹{order.depositPaid.toLocaleString()}</span>
        </div>
        <div>
          <span className="text-zinc-500 block text-[10px]">Balance Due</span>
          <span className="text-amber-400 font-bold">₹{order.balanceDue.toLocaleString()}</span>
        </div>
      </div>

      {/* Allowed FSM Transitions Bar */}
      <div className="space-y-2">
        <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block">
          Valid FSM Transitions:
        </span>
        <div className="flex flex-wrap gap-2">
          {allowed.map((target) => (
            <AppButton key={target} variant="primary" size="sm" onClick={() => onTransition(target)}>
              → Move to {target}
            </AppButton>
          ))}

          {order.balanceDue > 0 && order.currentStatus === 'SERVICE_COMPLETED' && (
            <AppButton variant="primary" size="sm" onClick={onCollectPayment}>
              💵 Collect Remaining Balance (₹{order.balanceDue})
            </AppButton>
          )}

          {order.currentStatus !== 'CLOSED' && order.currentStatus !== 'CANCELLED' && (
            <AppButton
              variant="danger"
              size="sm"
              onClick={() => onTransition('CANCELLED', true)}
            >
              ⚠️ Admin Override Cancel
            </AppButton>
          )}
        </div>
      </div>
    </div>
  );
};
