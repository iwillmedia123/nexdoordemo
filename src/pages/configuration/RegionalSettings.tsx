import React from 'react';
import type { RegionalConfig } from '../../types/configuration.types';

interface RegionalSettingsProps {
  config: RegionalConfig;
  onChange: (data: Partial<RegionalConfig>) => void;
}

export const RegionalSettings: React.FC<RegionalSettingsProps> = ({ config, onChange }) => {
  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>🌐</span> Regional & Locale Settings
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Configure default timezone, currency symbol, date formatting, and language defaults.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">System Timezone</label>
          <select
            value={config.timezone}
            onChange={(e) => onChange({ timezone: e.target.value })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          >
            <option value="Asia/Kolkata">Asia/Kolkata (IST +05:30)</option>
            <option value="UTC">UTC (Universal Coordinated Time)</option>
            <option value="Asia/Dubai">Asia/Dubai (GST +04:00)</option>
            <option value="America/New_York">America/New_York (EST -05:00)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Currency Symbol</label>
          <input
            type="text"
            value={config.currencySymbol}
            onChange={(e) => onChange({ currencySymbol: e.target.value })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Date Display Format</label>
          <select
            value={config.dateFormat}
            onChange={(e) => onChange({ dateFormat: e.target.value })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          >
            <option value="DD/MM/YYYY">DD/MM/YYYY (31/12/2026)</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD (2026-12-31)</option>
            <option value="MM/DD/YYYY">MM/DD/YYYY (12/31/2026)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Default Language</label>
          <input
            type="text"
            value={config.defaultLanguage}
            onChange={(e) => onChange({ defaultLanguage: e.target.value })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>
    </div>
  );
};
