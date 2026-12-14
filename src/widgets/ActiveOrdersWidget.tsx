import React from 'react';
import { Activity } from 'lucide-react';

export interface ActiveOrdersWidgetProps {
  count?: number;
}

export const ActiveOrdersWidget: React.FC<ActiveOrdersWidgetProps> = ({ count = 8 }) => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-3xl font-bold tracking-tight text-slate-900">{count}</span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
          <Activity className="h-3 w-3" /> In Field
        </span>
      </div>
      <p className="text-xs text-slate-500 font-medium">Orders currently in progress</p>
    </div>
  );
};
