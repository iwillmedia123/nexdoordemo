import React from 'react';
import { Clock } from 'lucide-react';

export interface PendingBalanceWidgetProps {
  amount?: number;
}

export const PendingBalanceWidget: React.FC<PendingBalanceWidgetProps> = ({ amount = 12400 }) => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-3xl font-bold tracking-tight text-slate-900">
          ₹{amount.toLocaleString()}
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
          <Clock className="h-3 w-3" /> Due Collection
        </span>
      </div>
      <p className="text-xs text-slate-500 font-medium">Post-service pending balance</p>
    </div>
  );
};
