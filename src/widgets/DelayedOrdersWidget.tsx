import React from 'react';
import { AlertCircle, CheckCircle2, Clock } from 'lucide-react';

export interface DelayedOrdersWidgetProps {
  delayedOrders?: { id: string; delayMinutes: number; status: string }[];
}

export const DelayedOrdersWidget: React.FC<DelayedOrdersWidgetProps> = ({
  delayedOrders = [{ id: 'NEX-8891-3412', delayMinutes: 15, status: 'Warning' }],
}) => {
  if (!delayedOrders || delayedOrders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-4 rounded-lg bg-emerald-50/50 border border-emerald-200 text-center space-y-1.5 h-full">
        <CheckCircle2 className="h-6 w-6 text-emerald-600" />
        <h5 className="text-xs font-bold text-slate-900">No SLA Delays</h5>
        <p className="text-[11px] text-slate-600 font-medium">All active service orders are within SLA targets.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {delayedOrders.map((order) => (
        <div
          key={order.id}
          className="flex items-center justify-between p-3 rounded-lg bg-amber-50/80 border border-amber-200 text-amber-900 shadow-xs"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
            <div>
              <span className="text-xs font-bold text-slate-900 block font-mono">{order.id}</span>
              <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                <Clock className="h-3 w-3 text-slate-400" /> Scheduled Window Exceeded
              </span>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 bg-amber-100 border border-amber-300 px-2.5 py-1 rounded-md">
            {order.delayMinutes}m Delay Warning
          </span>
        </div>
      ))}
    </div>
  );
};
