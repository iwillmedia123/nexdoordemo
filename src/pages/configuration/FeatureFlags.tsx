import React from 'react';
import type { FeatureFlagsConfig } from '../../types/configuration.types';

interface FeatureFlagsProps {
  flags: FeatureFlagsConfig;
  onChange: (data: Partial<FeatureFlagsConfig>) => void;
}

export const FeatureFlags: React.FC<FeatureFlagsProps> = ({ flags, onChange }) => {
  const flagItems: { key: keyof FeatureFlagsConfig; title: string; desc: string }[] = [
    { key: 'enableCoupons', title: 'Enable Coupon Code Engine', desc: 'Allow customers to redeem promotional discount codes' },
    { key: 'enableDeposits', title: 'Enable Advance Deposits', desc: 'Require partial advance payment during checkout' },
    { key: 'enableGuestTracking', title: 'Enable Passwordless Guest Tracking', desc: 'Allow guests to track order status using Mobile + Order ID' },
    { key: 'enableTeamAssignment', title: 'Enable Service Team Dispatch', desc: 'Enable operational team assignment and lead notifications' },
    { key: 'enableNotifications', title: 'Enable Automated WhatsApp/SMS Notifications', desc: 'Trigger automated status notifications during order lifecycle transitions' },
    { key: 'enableAnalytics', title: 'Enable Executive BI Analytics', desc: 'Collect and aggregate metrics for executive dashboard widgets' },
    { key: 'enableExperimentalFeatures', title: 'Enable Experimental Engine Features', desc: 'Unlock experimental pricing formulas and simulator tools' },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>🚩</span> Feature Toggles & Capabilities
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Enable or disable platform capabilities instantly across all business modules.
        </p>
      </div>

      <div className="space-y-3">
        {flagItems.map((flag) => (
          <div key={flag.key} className="flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-xl p-4">
            <div>
              <h4 className="text-sm font-semibold text-zinc-100">{flag.title}</h4>
              <p className="text-xs text-zinc-400 mt-0.5">{flag.desc}</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={!!flags[flag.key]}
                onChange={(e) => onChange({ [flag.key]: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};
