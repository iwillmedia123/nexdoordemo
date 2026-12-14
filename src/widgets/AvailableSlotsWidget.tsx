import React from 'react';
import { Sun, Moon, CalendarCheck } from 'lucide-react';

export const AvailableSlotsWidget: React.FC = () => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200">
        <div className="flex items-center gap-2">
          <Sun className="h-4 w-4 text-amber-500" />
          <span className="text-xs font-semibold text-slate-700">Open Afternoon Slots</span>
        </div>
        <span className="text-xs font-bold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-md">
          12 Open
        </span>
      </div>

      <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200">
        <div className="flex items-center gap-2">
          <Moon className="h-4 w-4 text-indigo-500" />
          <span className="text-xs font-semibold text-slate-700">Open Evening Slots</span>
        </div>
        <span className="text-xs font-bold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-md">
          6 Open
        </span>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-500 px-0.5 pt-0.5">
        <span className="flex items-center gap-1">
          <CalendarCheck className="h-3 w-3 text-slate-400" /> 18 Total Slots Available Today
        </span>
        <span className="font-semibold text-emerald-700">72% Booked</span>
      </div>
    </div>
  );
};
