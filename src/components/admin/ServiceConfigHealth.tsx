import React from 'react';

export type ConfigHealthStatus = 'configured' | 'pending' | 'missing';

export interface ConfigHealthItem {
  key: string;
  label: string;
  status: ConfigHealthStatus;
  details?: string;
}

export interface ServiceConfigHealthProps {
  items?: ConfigHealthItem[];
  className?: string;
}

export const ServiceConfigHealth: React.FC<ServiceConfigHealthProps> = ({
  items = [
    { key: 'categories', label: 'Categories', status: 'configured', details: '2 categories attached' },
    { key: 'attributes', label: 'Attributes', status: 'configured', details: '3 attributes defined' },
    { key: 'packages', label: 'Packages', status: 'configured', details: 'Standard, Premium, Express' },
    { key: 'pricing', label: 'Pricing Matrix', status: 'configured', details: 'Active Version V2026_Q3' },
    { key: 'promotions', label: 'Promotions', status: 'pending', details: 'Optional promo rules' },
    { key: 'availability', label: 'Availability', status: 'configured', details: '08:00 AM - 08:00 PM' },
  ],
  className = '',
}) => {
  const getBadgeStyle = (status: ConfigHealthStatus) => {
    switch (status) {
      case 'configured':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'pending':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'missing':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
    }
  };

  return (
    <div
      className={`rounded-2xl border border-[#333945] bg-[#15181e] p-6 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] ${className}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h4 className="text-[10px] font-bold font-sans uppercase tracking-widest text-[#8e94a2]">
            Service Configuration Health
          </h4>
          <p className="text-xs text-[#8e94a2] mt-0.5">Integration readiness for customer booking engine</p>
        </div>
        <span className="bg-[#f1d99b]/10 border border-[#f1d99b]/20 text-[#f1d99b] text-[10px] font-bold uppercase tracking-widest rounded-full px-3.5 py-1">
          Architecture Active
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.key}
            className="flex items-center justify-between rounded-xl border border-[#333945] bg-[#1f232c] p-3.5"
          >
            <div>
              <span className="text-xs font-bold text-white uppercase tracking-wide">{item.label}</span>
              {item.details && <p className="text-xs text-[#8e94a2]">{item.details}</p>}
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest ${getBadgeStyle(
                item.status
              )}`}
            >
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
