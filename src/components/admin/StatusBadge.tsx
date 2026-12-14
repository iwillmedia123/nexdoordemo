import React from 'react';
import { type AdminStatusVariant, statusVariantMap } from './tokens';

export interface StatusBadgeProps {
  status: AdminStatusVariant | string;
  customLabel?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
  showDot?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  customLabel,
  size = 'sm',
  className = '',
  showDot = true,
}) => {
  const normalizedKey = (status ? status.toLowerCase().replace(/\s+/g, '_') : 'inactive') as AdminStatusVariant;
  const variant = statusVariantMap[normalizedKey] || {
    label: customLabel || status || 'Unknown',
    bg: 'bg-slate-100 text-slate-700',
    text: 'text-slate-700',
    border: 'border-slate-200',
    dot: 'bg-slate-400',
  };

  const displayLabel = customLabel || variant.label;

  const sizeClasses =
    size === 'xs'
      ? 'px-1.5 py-0.5 text-[10px] font-medium'
      : size === 'sm'
      ? 'px-2 py-0.5 text-xs font-semibold'
      : size === 'lg'
      ? 'px-3 py-1 text-sm font-semibold'
      : 'px-2.5 py-1 text-xs font-semibold';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border ${variant.bg} ${variant.border} ${sizeClasses} ${className}`}
    >
      {showDot && <span className={`h-1.5 w-1.5 rounded-full ${variant.dot} shrink-0`} />}
      <span className="capitalize">{displayLabel}</span>
    </span>
  );
};
