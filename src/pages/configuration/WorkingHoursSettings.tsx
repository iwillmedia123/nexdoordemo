import React from 'react';
import type { WorkingHoursSetting } from '../../types/configuration.types';

interface WorkingHoursSettingsProps {
  workingHours: WorkingHoursSetting[];
  onChange: (workingHours: WorkingHoursSetting[]) => void;
}

export const WorkingHoursSettings: React.FC<WorkingHoursSettingsProps> = ({ workingHours, onChange }) => {
  const handleUpdateDay = (index: number, partial: Partial<WorkingHoursSetting>) => {
    const updated = workingHours.map((day, i) => (i === index ? { ...day, ...partial } : day));
    onChange(updated);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>🕒</span> Working Hours & Day-wise Schedules
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Configure operating hours, break windows, and working/non-working day toggles per day of week.
        </p>
      </div>

      <div className="space-y-3">
        {workingHours.map((day, index) => (
          <div key={day.dayOfWeek} className="flex flex-wrap items-center justify-between bg-zinc-900 border border-zinc-800 rounded-xl p-4 gap-4">
            <div className="flex items-center gap-3 min-w-[140px]">
              <input
                type="checkbox"
                checked={day.isWorkingDay}
                onChange={(e) => handleUpdateDay(index, { isWorkingDay: e.target.checked })}
                className="h-4 w-4 rounded border-zinc-700 bg-zinc-800 text-cyan-500"
              />
              <span className={`text-sm font-bold ${day.isWorkingDay ? 'text-zinc-100' : 'text-zinc-500 line-through'}`}>
                {day.dayName}
              </span>
            </div>

            {day.isWorkingDay ? (
              <div className="flex items-center gap-4 flex-wrap text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-zinc-400">Open:</span>
                  <input
                    type="time"
                    value={day.openTime}
                    onChange={(e) => handleUpdateDay(index, { openTime: e.target.value })}
                    className="bg-zinc-950 border border-zinc-800 rounded px-2 py-1 text-zinc-100 font-mono focus:outline-none"
                  />
                  <span className="text-zinc-400">Close:</span>
                  <input
                    type="time"
                    value={day.closeTime}
                    onChange={(e) => handleUpdateDay(index, { closeTime: e.target.value })}
                    className="bg-zinc-950 border border-zinc-800 rounded px-2 py-1 text-zinc-100 font-mono focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-2 border-l border-zinc-800 pl-4">
                  <span className="text-zinc-400">Break:</span>
                  <input
                    type="time"
                    value={day.breakStart}
                    onChange={(e) => handleUpdateDay(index, { breakStart: e.target.value })}
                    className="bg-zinc-950 border border-zinc-800 rounded px-2 py-1 text-zinc-400 font-mono focus:outline-none"
                  />
                  <span className="text-zinc-500">-</span>
                  <input
                    type="time"
                    value={day.breakEnd}
                    onChange={(e) => handleUpdateDay(index, { breakEnd: e.target.value })}
                    className="bg-zinc-950 border border-zinc-800 rounded px-2 py-1 text-zinc-400 font-mono focus:outline-none"
                  />
                </div>
              </div>
            ) : (
              <span className="text-xs font-semibold text-rose-400/80 bg-rose-500/10 border border-rose-500/20 px-2.5 py-1 rounded-md">
                Off / Non-Working Day
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
