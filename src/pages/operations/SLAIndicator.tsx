import React from 'react';

export interface SLAIndicatorProps {
  isWarning: boolean;
  minutesRemaining: number;
}

export const SLAIndicator: React.FC<SLAIndicatorProps> = ({ isWarning, minutesRemaining }) => {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
        isWarning
          ? 'bg-rose-500/10 text-rose-400 border-rose-500/30 animate-pulse'
          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
      }`}
    >
      <span>⏱️</span> {isWarning ? `SLA WARN: ${minutesRemaining}m` : `SLA OK (${minutesRemaining}m)`}
    </span>
  );
};
