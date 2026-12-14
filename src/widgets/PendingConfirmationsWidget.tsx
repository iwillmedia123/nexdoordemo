import React from 'react';
import { AlertTriangle } from 'lucide-react';

export interface PendingConfirmationsWidgetProps {
  count?: number;
}

export const PendingConfirmationsWidget: React.FC<PendingConfirmationsWidgetProps> = ({ count = 3 }) => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-3xl font-bold tracking-tight text-slate-900">{count}</span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
          <AlertTriangle className="h-3 w-3" /> Review Due
        </span>
      </div>
      <p className="text-xs text-slate-500 font-medium">New bookings awaiting confirmation</p>
    </div>
  );
};
