import React from 'react';
import { FolderTree } from 'lucide-react';

export const TopCategoriesWidget: React.FC = () => {
  const categories = [
    { rank: 1, name: 'Apartment Deep Clean', volume: 54, color: 'bg-emerald-500' },
    { rank: 2, name: 'Villa & Bungalow Cleaning', volume: 28, color: 'bg-sky-500' },
    { rank: 3, name: 'Vehicle & Fleet Detailing', volume: 18, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-3">
      {categories.map((cat) => (
        <div key={cat.rank} className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-800 flex items-center gap-2">
              <FolderTree className="h-3.5 w-3.5 text-slate-400" />
              {cat.name}
            </span>
            <span className="font-bold text-slate-900">{cat.volume}% Volume</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200/60">
            <div
              style={{ width: `${cat.volume}%` }}
              className={`${cat.color} h-full rounded-full transition-all duration-500`}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
