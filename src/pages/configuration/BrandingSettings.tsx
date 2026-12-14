import React from 'react';
import type { BrandingConfig } from '../../types/configuration.types';

interface BrandingSettingsProps {
  config: BrandingConfig;
  onChange: (data: Partial<BrandingConfig>) => void;
}

export const BrandingSettings: React.FC<BrandingSettingsProps> = ({ config, onChange }) => {
  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>🎨</span> Branding & Visual Identity
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Configure primary accent colors, logos, icons, and customer-facing brand details.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Brand Name</label>
          <input
            type="text"
            value={config.brandName}
            onChange={(e) => onChange({ brandName: e.target.value })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Primary Accent Color</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={config.primaryColor}
              onChange={(e) => onChange({ primaryColor: e.target.value })}
              className="h-9 w-12 bg-zinc-900 border border-zinc-800 rounded p-1 cursor-pointer"
            />
            <input
              type="text"
              value={config.primaryColor}
              onChange={(e) => onChange({ primaryColor: e.target.value })}
              className="flex-1 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm font-mono text-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Logo Image URL</label>
          <input
            type="text"
            value={config.logoUrl}
            onChange={(e) => onChange({ logoUrl: e.target.value })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Support Phone Line</label>
          <input
            type="text"
            value={config.supportPhone}
            onChange={(e) => onChange({ supportPhone: e.target.value })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>
    </div>
  );
};
