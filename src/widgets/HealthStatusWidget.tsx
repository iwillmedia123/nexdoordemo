import React from 'react';
import { ShieldCheck, Cpu, Database, Server, Zap, CheckCircle2 } from 'lucide-react';

export const HealthStatusWidget: React.FC = () => {
  const engineServices = [
    { name: 'Pricing Engine', status: 'Operational', icon: Cpu, latency: '12ms' },
    { name: 'Availability Engine', status: 'Operational', icon: Server, latency: '18ms' },
    { name: 'Booking Wizard', status: 'Operational', icon: Zap, latency: '15ms' },
    { name: 'Order FSM Engine', status: 'Operational', icon: ShieldCheck, latency: '8ms' },
    { name: 'Supabase Database', status: 'Operational', icon: Database, latency: '24ms' },
    { name: 'Upstash Cache', status: 'Operational', icon: Server, latency: '5ms' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
      {engineServices.map((svc) => {
        const Icon = svc.icon;
        return (
          <div
            key={svc.name}
            className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200 hover:bg-slate-100/80 transition"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-900 block truncate">{svc.name}</span>
                <span className="text-[10px] text-slate-500 font-medium flex items-center gap-1">
                  <Icon className="h-3 w-3 text-slate-400" /> {svc.latency}
                </span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md shrink-0">
              <CheckCircle2 className="h-3 w-3" /> Active
            </span>
          </div>
        );
      })}
    </div>
  );
};
