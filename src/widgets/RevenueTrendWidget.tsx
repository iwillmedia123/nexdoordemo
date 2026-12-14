import React, { useState } from 'react';
import { DollarSign, TrendingUp } from 'lucide-react';

export const RevenueTrendWidget: React.FC = () => {
  const [hoveredPoint, setHoveredPoint] = useState<{ day: string; amount: number } | null>(null);

  const revenueData = [
    { day: 'Mon', amount: 42000, x: 25, y: 65 },
    { day: 'Tue', amount: 48950, x: 85, y: 48 },
    { day: 'Wed', amount: 45200, x: 145, y: 56 },
    { day: 'Thu', amount: 51000, x: 205, y: 42 },
    { day: 'Fri', amount: 58000, x: 265, y: 26 },
    { day: 'Sat', amount: 62500, x: 325, y: 15 },
    { day: 'Sun', amount: 35000, x: 385, y: 80 },
  ];

  const pathD = `M 25 65 C 55 55, 60 48, 85 48 C 110 48, 125 56, 145 56 C 165 56, 185 42, 205 42 C 225 42, 245 26, 265 26 C 285 26, 305 15, 325 15 C 345 15, 365 80, 385 80`;
  const areaD = `${pathD} L 385 100 L 25 100 Z`;

  return (
    <div className="space-y-4">
      {/* Chart Header Meta */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="font-semibold text-slate-700">7-Day Revenue Trajectory</span>
        </div>
        {hoveredPoint ? (
          <span className="font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
            {hoveredPoint.day}: ₹{hoveredPoint.amount.toLocaleString()}
          </span>
        ) : (
          <span className="text-slate-500 font-medium">Hover chart for revenue points</span>
        )}
      </div>

      {/* Real SVG Analytics Curve Chart */}
      <div className="relative w-full h-36 bg-slate-50/60 rounded-lg border border-slate-200/80 p-2 overflow-hidden">
        <svg className="w-full h-full" viewBox="0 0 410 110" preserveAspectRatio="none">
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid Lines */}
          <line x1="0" y1="25" x2="410" y2="25" stroke="#e2e8f0" strokeDasharray="3 3" />
          <line x1="0" y1="50" x2="410" y2="50" stroke="#e2e8f0" strokeDasharray="3 3" />
          <line x1="0" y1="75" x2="410" y2="75" stroke="#e2e8f0" strokeDasharray="3 3" />

          {/* Area Fill */}
          <path d={areaD} fill="url(#revenueGradient)" />

          {/* Line Stroke */}
          <path d={pathD} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />

          {/* Data Points */}
          {revenueData.map((pt) => (
            <g key={pt.day} className="cursor-pointer" onMouseEnter={() => setHoveredPoint(pt)}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r="4"
                fill="#ffffff"
                stroke="#10b981"
                strokeWidth="2.5"
                className="transition-transform hover:scale-125"
              />
            </g>
          ))}
        </svg>

        {/* X-Axis Labels */}
        <div className="flex justify-between px-2 text-[10px] font-semibold text-slate-500 uppercase -mt-2">
          {revenueData.map((d) => (
            <span key={d.day}>{d.day}</span>
          ))}
        </div>
      </div>

      {/* Summary Insights */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
          <span className="text-[10px] font-semibold uppercase text-slate-500 block">Weekly Gross</span>
          <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5 mt-0.5">
            <DollarSign className="h-3.5 w-3.5 text-emerald-600" /> ₹3,42,650
          </span>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
          <span className="text-[10px] font-semibold uppercase text-slate-500 block">Monthly Run Rate</span>
          <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5 mt-0.5">
            <TrendingUp className="h-3.5 w-3.5 text-sky-600" /> ₹14,68,000
          </span>
        </div>
      </div>
    </div>
  );
};
