import React from 'react';
import type { SystemPreferencesConfig } from '../../types/configuration.types';

interface SystemPreferencesProps {
  config: SystemPreferencesConfig;
  onChange: (data: Partial<SystemPreferencesConfig>) => void;
}

export const SystemPreferences: React.FC<SystemPreferencesProps> = ({ config, onChange }) => {
  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>⚙️</span> System & Admin Preferences
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Configure default admin theme, default startup dashboard, and emergency maintenance mode.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Default UI Theme</label>
          <select
            value={config.theme}
            onChange={(e) => onChange({ theme: e.target.value as any })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          >
            <option value="dark">Enterprise Dark Mode (Recommended)</option>
            <option value="light">Light Mode</option>
            <option value="system">System Preference</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Default Startup Dashboard</label>
          <select
            value={config.defaultDashboard}
            onChange={(e) => onChange({ defaultDashboard: e.target.value })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          >
            <option value="executive_bi">Executive BI Dashboard</option>
            <option value="operations_queue">Operations Center Queue</option>
            <option value="service_catalog">Services Catalog</option>
          </select>
        </div>

        <div className="md:col-span-2 flex items-center justify-between bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mt-2">
          <div>
            <h4 className="text-sm font-semibold text-amber-300 flex items-center gap-2">
              <span>⚠️</span> Maintenance Mode
            </h4>
            <p className="text-xs text-amber-200/70 mt-0.5">
              Temporarily restrict new bookings while allowing admin operational access.
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={config.maintenanceMode}
              onChange={(e) => onChange({ maintenanceMode: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
          </label>
        </div>
      </div>
    </div>
  );
};
