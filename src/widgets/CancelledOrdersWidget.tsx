import React from 'react';
import { XCircle } from 'lucide-react';

export interface CancelledOrdersWidgetProps {
  count?: number;
}

export const CancelledOrdersWidget: React.FC<CancelledOrdersWidgetProps> = ({ count = 1 }) => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-3xl font-bold tracking-tight text-slate-900">{count}</span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
          <XCircle className="h-3 w-3" /> 2.1% Rate
        </span>
      </div>
      <p className="text-xs text-slate-500 font-medium">Customer-initiated cancellations</p>
    </div>
  );
};
