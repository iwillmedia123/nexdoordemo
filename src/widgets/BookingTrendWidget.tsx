import React, { useState } from 'react';
import { Clock, TrendingUp } from 'lucide-react';

export const BookingTrendWidget: React.FC = () => {
  const [hoveredPoint, setHoveredPoint] = useState<{ day: string; count: number } | null>(null);

  const trendData = [
    { day: 'Mon', count: 14, x: 25, y: 70 },
    { day: 'Tue', count: 17, x: 85, y: 55 },
    { day: 'Wed', count: 15, x: 145, y: 65 },
    { day: 'Thu', count: 19, x: 205, y: 45 },
    { day: 'Fri', count: 22, x: 265, y: 30 },
    { day: 'Sat', count: 26, x: 325, y: 15 },
    { day: 'Sun', count: 18, x: 385, y: 50 },
  ];

  const pathD = `M 25 70 C 55 60, 60 55, 85 55 C 110 55, 125 65, 145 65 C 165 65, 185 45, 205 45 C 225 45, 245 30, 265 30 C 285 30, 305 15, 325 15 C 345 15, 365 50, 385 50`;
  const areaD = `${pathD} L 385 100 L 25 100 Z`;

  return (
    <div className="space-y-4">
      {/* Chart Header Meta */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-sky-500" />
          <span className="font-semibold text-slate-700">7-Day Booking Velocity</span>
        </div>
        {hoveredPoint ? (
          <span className="font-bold text-sky-600 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-md">
            {hoveredPoint.day}: {hoveredPoint.count} Bookings
          </span>
        ) : (
          <span className="text-slate-500 font-medium">Hover chart for daily breakdown</span>
        )}
      </div>

      {/* Real SVG Analytics Curve Chart */}
      <div className="relative w-full h-36 bg-slate-50/60 rounded-lg border border-slate-200/80 p-2 overflow-hidden">
        <svg className="w-full h-full" viewBox="0 0 410 110" preserveAspectRatio="none">
          <defs>
            <linearGradient id="bookingGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid Lines */}
          <line x1="0" y1="25" x2="410" y2="25" stroke="#e2e8f0" strokeDasharray="3 3" />
          <line x1="0" y1="50" x2="410" y2="50" stroke="#e2e8f0" strokeDasharray="3 3" />
          <line x1="0" y1="75" x2="410" y2="75" stroke="#e2e8f0" strokeDasharray="3 3" />

          {/* Area Fill */}
          <path d={areaD} fill="url(#bookingGradient)" />

          {/* Line Stroke */}
          <path d={pathD} fill="none" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" />

          {/* Data Points */}
          {trendData.map((pt) => (
            <g key={pt.day} className="cursor-pointer" onMouseEnter={() => setHoveredPoint(pt)}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r="4"
                fill="#ffffff"
                stroke="#0284c7"
                strokeWidth="2.5"
                className="transition-transform hover:scale-125"
              />
            </g>
          ))}
        </svg>

        {/* X-Axis Labels */}
        <div className="flex justify-between px-2 text-[10px] font-semibold text-slate-500 uppercase -mt-2">
          {trendData.map((d) => (
            <span key={d.day}>{d.day}</span>
          ))}
        </div>
      </div>

      {/* Summary Insights */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
          <span className="text-[10px] font-semibold uppercase text-slate-500 block">Daily Average</span>
          <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5 mt-0.5">
            <TrendingUp className="h-3.5 w-3.5 text-sky-600" /> 16 Bookings / Day
          </span>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
          <span className="text-[10px] font-semibold uppercase text-slate-500 block">Peak Window</span>
          <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5 mt-0.5">
            <Clock className="h-3.5 w-3.5 text-amber-600" /> 09:00 - 11:30 AM
          </span>
        </div>
      </div>
    </div>
  );
};
