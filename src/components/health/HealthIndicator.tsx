import React from 'react';
import { AppBadge } from '../primitives/AppBadge';

export type HealthState =
  | 'Healthy'
  | 'Warning'
  | 'Error'
  | 'Disabled'
  | 'ReadOnly'
  | 'FutureModule';

export interface HealthIndicatorProps {
  status: HealthState;
  label?: string;
  showIcon?: boolean;
}

export const HealthIndicator: React.FC<HealthIndicatorProps> = ({
  status,
  label,
  showIcon = true,
}) => {
  const statusConfig: Record<
    HealthState,
    { variant: 'success' | 'warning' | 'error' | 'neutral' | 'cyan'; icon: string; text: string }
  > = {
    Healthy: { variant: 'success', icon: '🟢', text: 'Configured & Healthy' },
    Warning: { variant: 'warning', icon: '🟡', text: 'Incomplete / Warning' },
    Error: { variant: 'error', icon: '🔴', text: 'Configuration Missing' },
    Disabled: { variant: 'neutral', icon: '⚪', text: 'Disabled State' },
    ReadOnly: { variant: 'cyan', icon: '🔵', text: 'Read Only Mode' },
    FutureModule: { variant: 'neutral', icon: '🔒', text: 'Future Module' },
  };

  const current = statusConfig[status];

  return (
    <AppBadge variant={current.variant}>
      <span className="flex items-center gap-1.5">
        {showIcon && <span>{current.icon}</span>}
        <span>{label || current.text}</span>
      </span>
    </AppBadge>
  );
};
