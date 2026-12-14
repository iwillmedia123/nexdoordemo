import React from 'react';
import { useAvailability } from '../../hooks/availability/useAvailability';
import { CalendarGenerator } from '../../services/application/CalendarGenerator';
import { HealthIndicator } from '../../components/health/HealthIndicator';

export const AvailabilityCalendar: React.FC = () => {
  const { blockedDates } = useAvailability();

  const calendarDays = CalendarGenerator.generateMonthCalendar(2026, 7, blockedDates); // August 2026

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-white tracking-wide">Availability Visual Calendar</h1>
            <HealthIndicator status="Healthy" label="August 2026 View" />
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Visual month overview displaying blocked dates, public holidays, and open booking slots.
          </p>
        </div>
      </div>

      <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-4">
        <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
          <h3 className="text-sm font-bold text-white">August 2026</h3>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Available
            </span>
            <span className="flex items-center gap-1.5 text-rose-400">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Blocked Date
            </span>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div key={d} className="text-center font-bold text-xs text-zinc-400 py-2">
              {d}
            </div>
          ))}

          {calendarDays.map((day) => (
            <div
              key={day.date}
              className={`p-3 rounded-xl border text-center transition-all min-h-[70px] flex flex-col justify-between ${
                day.isBlocked
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                  : 'bg-zinc-950 border-zinc-800 text-zinc-200 hover:border-cyan-500/50'
              }`}
            >
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold">{day.dayNumber}</span>
                {day.isToday && (
                  <span className="text-[9px] font-bold bg-cyan-500 text-black px-1 rounded">TODAY</span>
                )}
              </div>
              <span className="text-[10px] truncate block">
                {day.isBlocked ? day.blockedReason : '5 Slots'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
