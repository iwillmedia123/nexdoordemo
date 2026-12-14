import React from 'react';

export const TopServicesWidget: React.FC = () => {
  const services = [
    { rank: 1, name: 'Full Home Deep Cleaning', share: 48, color: 'bg-sky-500' },
    { rank: 2, name: 'Commercial Kitchen Sanitization', share: 32, color: 'bg-indigo-500' },
    { rank: 3, name: 'Express Sofa & Upholstery Wash', share: 20, color: 'bg-amber-500' },
  ];

  return (
    <div className="space-y-3">
      {services.map((item) => (
        <div key={item.rank} className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-800 flex items-center gap-2">
              <span className="h-5 w-5 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
                #{item.rank}
              </span>
              {item.name}
            </span>
            <span className="font-bold text-slate-900">{item.share}% Share</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200/60">
            <div
              style={{ width: `${item.share}%` }}
              className={`${item.color} h-full rounded-full transition-all duration-500`}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
