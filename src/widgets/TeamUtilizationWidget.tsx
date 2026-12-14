import React from 'react';
import { Users, CheckCircle2 } from 'lucide-react';

export const TeamUtilizationWidget: React.FC = () => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-slate-500" />
          <span className="text-xs font-semibold text-slate-700">Active Mobile Crews</span>
        </div>
        <span className="text-xs font-bold text-slate-900">5 / 6 Crews On Field</span>
      </div>

      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-slate-500 font-medium">
          <span>Capacity Allocation</span>
          <span className="font-bold text-emerald-700">84%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden border border-slate-200">
          <div className="bg-emerald-500 h-full rounded-full w-[84%] transition-all duration-500" />
        </div>
      </div>

      <div className="flex items-center justify-between pt-1">
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
          <CheckCircle2 className="h-3 w-3" /> Optimal Efficiency
        </span>
        <span className="text-[11px] text-slate-400 font-medium">1 Crew Standby</span>
      </div>
    </div>
  );
};
