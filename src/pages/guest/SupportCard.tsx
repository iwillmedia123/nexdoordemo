import React from 'react';
import { AppButton } from '../../components/primitives/AppButton';

export const SupportCard: React.FC = () => {
  return (
    <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-3">
      <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
        <span>☎️</span> Customer Help & Support
      </h3>

      <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-3 text-xs">
        <p className="text-zinc-400">
          Need assistance or want to communicate special instructions to your assigned crew? Contact support.
        </p>

        <div className="flex gap-2">
          <AppButton variant="secondary" size="sm" onClick={() => alert('Support helpline: +91 1800-NEXDOOR')}>
            📞 Call Hotline
          </AppButton>
          <AppButton variant="secondary" size="sm" onClick={() => alert('Support email: support@nexdoor.in')}>
            ✉️ Email Support
          </AppButton>
        </div>
      </div>
    </div>
  );
};
