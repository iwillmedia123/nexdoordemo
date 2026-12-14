import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, ClipboardList, Calendar, Layers, Settings, ChevronRight } from 'lucide-react';

export const QuickActionsWidget: React.FC = () => {
  const navigate = useNavigate();

  const actions = [
    {
      title: 'Create Booking',
      desc: 'Launch wizard',
      icon: PlusCircle,
      path: '/admin/booking-wizard',
      color: 'bg-sky-50 text-sky-600 border-sky-200 hover:bg-sky-100',
    },
    {
      title: 'View Orders',
      desc: 'Manage lifecycle',
      icon: ClipboardList,
      path: '/admin/orders',
      color: 'bg-indigo-50 text-indigo-600 border-indigo-200 hover:bg-indigo-100',
    },
    {
      title: 'Manage Availability',
      desc: 'Slots & schedules',
      icon: Calendar,
      path: '/admin/availability',
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100',
    },
    {
      title: 'Services Catalog',
      desc: 'Pricing & tiers',
      icon: Layers,
      path: '/admin/services',
      color: 'bg-purple-50 text-purple-600 border-purple-200 hover:bg-purple-100',
    },
    {
      title: 'System Config',
      desc: 'Platform settings',
      icon: Settings,
      path: '/admin/configuration',
      color: 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200/80',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {actions.map((act) => {
        const Icon = act.icon;
        return (
          <button
            key={act.path}
            onClick={() => navigate(act.path)}
            className={`flex flex-col justify-between p-3.5 rounded-xl border text-left transition-all shadow-xs group ${act.color}`}
          >
            <div className="flex items-center justify-between w-full">
              <Icon className="h-5 w-5 shrink-0" />
              <ChevronRight className="h-4 w-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </div>
            <div className="mt-3">
              <span className="text-xs font-bold block text-slate-900">{act.title}</span>
              <span className="text-[10px] text-slate-500 font-medium block mt-0.5">{act.desc}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
};
