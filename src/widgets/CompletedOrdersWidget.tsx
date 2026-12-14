import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export interface CompletedOrdersWidgetProps {
  count?: number;
}

export const CompletedOrdersWidget: React.FC<CompletedOrdersWidgetProps> = ({ count = 42 }) => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-3xl font-bold tracking-tight text-slate-900">{count}</span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="h-3 w-3" /> +12% vs week
        </span>
      </div>
      <p className="text-xs text-slate-500 font-medium">Fulfilled service orders this week</p>
    </div>
  );
};
