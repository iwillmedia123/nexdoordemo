import React, { useState } from 'react';
import { useOrderLifecycle } from '../../hooks/orders/useOrderLifecycle';
import { useOrderTimeline } from '../../hooks/orders/useOrderTimeline';
import type { OrderStatus } from '../../types/order-lifecycle.types';
import { OrderTimeline } from './OrderTimeline';
import { OrderStatusCard } from './OrderStatusCard';
import { TransitionHistory } from './TransitionHistory';
import { HealthIndicator } from '../../components/health/HealthIndicator';

export const OrderLifecyclePage: React.FC = () => {
  const { orders, transitionOrder, collectPayment } = useOrderLifecycle();
  const [selectedOrderId, setSelectedOrderId] = useState<string>('ord_1001');

  const activeOrder = orders.find((o) => o.orderId === selectedOrderId) || orders[0];
  const { transitions, auditLogs } = useOrderTimeline(activeOrder?.orderId || '');

  const handleTransition = async (targetStatus: OrderStatus, isForceOverride: boolean = false) => {
    if (!activeOrder) return;
    try {
      await transitionOrder(
        {
          orderId: activeOrder.orderId,
          targetStatus,
          performedBy: 'Lead Engineer (Admin)',
          reason: isForceOverride ? 'Manual Admin Override Action' : undefined,
        },
        isForceOverride
      );
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Transition failed');
    }
  };

  const handleCollect = async () => {
    if (!activeOrder) return;
    try {
      await collectPayment({
        orderId: activeOrder.orderId,
        paymentMethod: 'UPI',
        amountCollected: activeOrder.balanceDue,
        performedBy: 'Lead Engineer (Admin)',
      });
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Collect payment failed');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-white tracking-wide">Enterprise Order Lifecycle FSM</h1>
            <HealthIndicator status="Healthy" label="FSM Engine Active" />
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Finite State Machine order lifecycle engine enforcing valid state transitions, balance collections, and audit trails.
          </p>
        </div>
      </div>

      {/* Select Active Order Selector */}
      <div className="flex items-center gap-3 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
        <span className="text-xs font-bold text-zinc-400">Select Order to Manage:</span>
        <div className="flex gap-2">
          {orders.map((o) => (
            <button
              key={o.orderId}
              onClick={() => setSelectedOrderId(o.orderId)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                selectedOrderId === o.orderId
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                  : 'bg-zinc-950 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {o.trackingId} ({o.currentStatus})
            </button>
          ))}
        </div>
      </div>

      {activeOrder && (
        <div className="space-y-6">
          <OrderTimeline currentStatus={activeOrder.currentStatus} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <OrderStatusCard
              order={activeOrder}
              onTransition={handleTransition}
              onCollectPayment={handleCollect}
            />
            <TransitionHistory transitions={transitions} auditLogs={auditLogs} />
          </div>
        </div>
      )}
    </div>
  );
};
