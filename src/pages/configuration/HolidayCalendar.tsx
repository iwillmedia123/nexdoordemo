import React, { useState } from 'react';
import type { HolidayCalendarEntry } from '../../types/configuration.types';

interface HolidayCalendarProps {
  holidays: HolidayCalendarEntry[];
  onChange: (holidays: HolidayCalendarEntry[]) => void;
}

export const HolidayCalendar: React.FC<HolidayCalendarProps> = ({ holidays, onChange }) => {
  const [newDate, setNewDate] = useState('');
  const [newName, setNewName] = useState('');
  const [newType, setNewType] = useState<'NATIONAL' | 'REGIONAL' | 'COMPANY'>('NATIONAL');

  const handleAdd = () => {
    if (!newDate || !newName) return;
    const entry: HolidayCalendarEntry = {
      id: `hol_${Date.now()}`,
      date: newDate,
      name: newName,
      type: newType,
      isRecurring: true,
      appliesToAllServices: true,
    };
    onChange([...holidays, entry]);
    setNewDate('');
    setNewName('');
  };

  const handleRemove = (id: string) => {
    onChange(holidays.filter((h) => h.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>🏖️</span> Holiday Calendar & Blackout Dates
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Manage national, regional, and company holiday blackout days for booking availability.
        </p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-3">
        <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Add Holiday Entry</h4>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            type="date"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
            className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
          <input
            type="text"
            placeholder="Holiday Name (e.g. Republic Day)"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
          <select
            value={newType}
            onChange={(e) => setNewType(e.target.value as any)}
            className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-cyan-500"
          >
            <option value="NATIONAL">National Holiday</option>
            <option value="REGIONAL">Regional Holiday</option>
            <option value="COMPANY">Company Holiday</option>
          </select>
          <button
            onClick={handleAdd}
            disabled={!newDate || !newName}
            className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs rounded-lg px-3 py-1.5 transition disabled:opacity-50"
          >
            + Add Holiday
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {holidays.map((hol) => (
          <div key={hol.id} className="flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-xl p-3.5">
            <div className="flex items-center gap-3">
              <span className="text-sm font-mono text-cyan-400 font-bold">{hol.date}</span>
              <span className="text-sm font-semibold text-zinc-100">{hol.name}</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">
                {hol.type}
              </span>
            </div>
            <button
              onClick={() => handleRemove(hol.id)}
              className="text-xs font-semibold text-rose-400 hover:text-rose-300 transition"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
