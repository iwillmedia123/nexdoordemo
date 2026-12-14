import React from 'react';
import { TrendingUp } from 'lucide-react';

export interface RevenueWidgetProps {
  amount?: number;
}

export const RevenueWidget: React.FC<RevenueWidgetProps> = ({ amount = 48950 }) => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-3xl font-bold tracking-tight text-slate-900">
          ₹{amount.toLocaleString()}
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <TrendingUp className="h-3 w-3" /> +24%
        </span>
      </div>
      <p className="text-xs text-slate-500 font-medium">Gross booking revenue vs yesterday</p>
    </div>
  );
};
