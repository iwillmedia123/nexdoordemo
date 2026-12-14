import React from 'react';
import type { BusinessProfileConfig } from '../../types/configuration.types';

interface BusinessProfileSettingsProps {
  config: BusinessProfileConfig;
  onChange: (data: Partial<BusinessProfileConfig>) => void;
}

export const BusinessProfileSettings: React.FC<BusinessProfileSettingsProps> = ({ config, onChange }) => {
  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>🏢</span> Business Profile Settings
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Configure central company profile, tax GST, contact details, and invoice prefixes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Company Registered Name</label>
          <input
            type="text"
            value={config.companyName}
            onChange={(e) => onChange({ companyName: e.target.value })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Brand / Trade Name</label>
          <input
            type="text"
            value={config.businessName}
            onChange={(e) => onChange({ businessName: e.target.value })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Support Email</label>
          <input
            type="email"
            value={config.email}
            onChange={(e) => onChange({ email: e.target.value })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Support Phone</label>
          <input
            type="text"
            value={config.phone}
            onChange={(e) => onChange({ phone: e.target.value })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">GST / Tax Identification Number</label>
          <input
            type="text"
            value={config.gstNumber}
            onChange={(e) => onChange({ gstNumber: e.target.value })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm font-mono text-cyan-400 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Invoice Number Prefix</label>
          <input
            type="text"
            value={config.invoicePrefix}
            onChange={(e) => onChange({ invoicePrefix: e.target.value })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm font-mono text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Registered Business Address</label>
          <textarea
            rows={2}
            value={config.address}
            onChange={(e) => onChange({ address: e.target.value })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>
    </div>
  );
};
