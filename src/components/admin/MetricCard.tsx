import React from 'react';
import { TrendingUp, TrendingDown, Minus, AlertTriangle, AlertCircle } from 'lucide-react';

export interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral' | 'warning' | 'critical';
  icon?: React.ReactNode;
  description?: string;
  className?: string;
  footer?: React.ReactNode;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  changeType = 'positive',
  icon,
  description,
  className = '',
  footer,
}) => {
  const getBadgeStyle = () => {
    switch (changeType) {
      case 'positive':
        return {
          bg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
          icon: <TrendingUp className="h-3 w-3 mr-1" />,
        };
      case 'negative':
        return {
          bg: 'bg-rose-50 text-rose-700 border-rose-200/80',
          icon: <TrendingDown className="h-3 w-3 mr-1" />,
        };
      case 'warning':
        return {
          bg: 'bg-amber-50 text-amber-700 border-amber-200/80',
          icon: <AlertTriangle className="h-3 w-3 mr-1" />,
        };
      case 'critical':
        return {
          bg: 'bg-rose-100 text-rose-800 border-rose-300 font-bold',
          icon: <AlertCircle className="h-3 w-3 mr-1" />,
        };
      case 'neutral':
      default:
        return {
          bg: 'bg-slate-100 text-slate-700 border-slate-200',
          icon: <Minus className="h-3 w-3 mr-1" />,
        };
    }
  };

  const badge = getBadgeStyle();

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-slate-200 bg-white p-5 shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 truncate">
            {title}
          </span>
          {icon && (
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 border border-slate-200 text-slate-700 shrink-0">
              {icon}
            </div>
          )}
        </div>

        <div className="mt-3 flex items-baseline justify-between gap-2 flex-wrap">
          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </span>
          {change && (
            <span
              className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold ${badge.bg}`}
            >
              {badge.icon}
              {change}
            </span>
          )}
        </div>

        {description && (
          <p className="mt-2 text-xs text-slate-500 leading-normal">{description}</p>
        )}
      </div>

      {footer && <div className="mt-4 pt-3 border-t border-slate-100">{footer}</div>}
    </div>
  );
};
