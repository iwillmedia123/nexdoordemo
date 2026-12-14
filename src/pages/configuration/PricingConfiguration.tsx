import React from 'react';
import type { PricingConfig } from '../../types/configuration.types';

interface PricingConfigurationProps {
  config: PricingConfig;
  onChange: (data: Partial<PricingConfig>) => void;
}

export const PricingConfiguration: React.FC<PricingConfigurationProps> = ({ config, onChange }) => {
  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>💰</span> Pricing, Tax & Deposit Configuration
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Configure statutory GST percentages, required advance deposit %, coupon rules, and currency rounding.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Tax Percentage (GST %)</label>
          <input
            type="number"
            step="0.1"
            value={config.taxPercentage}
            onChange={(e) => onChange({ taxPercentage: parseFloat(e.target.value) || 0 })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm font-semibold text-emerald-400 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Advance Deposit Required (%)</label>
          <input
            type="number"
            step="1"
            value={config.depositPercentage}
            onChange={(e) => onChange({ depositPercentage: parseFloat(e.target.value) || 0 })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm font-semibold text-cyan-400 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Coupon Stacking Behavior</label>
          <select
            value={config.couponBehavior}
            onChange={(e) => onChange({ couponBehavior: e.target.value as any })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          >
            <option value="SINGLE_USE">Single Best Coupon Allowed</option>
            <option value="ALLOW_MULTIPLE">Multiple Stackable Coupons Allowed</option>
            <option value="DISABLED">Coupons Disabled Platform-wide</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Price Rounding Policy</label>
          <select
            value={config.priceRounding}
            onChange={(e) => onChange({ priceRounding: e.target.value as any })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-cyan-500"
          >
            <option value="EXACT">Exact Calculation (No Rounding)</option>
            <option value="ROUND_UP">Round Up to Next Whole Rupee</option>
            <option value="ROUND_DOWN">Round Down to Whole Rupee</option>
          </select>
        </div>
      </div>
    </div>
  );
};
