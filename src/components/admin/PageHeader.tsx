import React from 'react';
import { StatusBadge } from './StatusBadge';
import { type AdminStatusVariant } from './tokens';

export interface PageHeaderAction {
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  disabled?: boolean;
}

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; href?: string }[];
  status?: AdminStatusVariant | string;
  badge?: React.ReactNode;
  primaryAction?: PageHeaderAction;
  secondaryActions?: PageHeaderAction[];
  className?: string;
  children?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  breadcrumbs,
  status,
  badge,
  primaryAction,
  secondaryActions,
  className = '',
  children,
}) => {
  return (
    <div className={`flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between border-b border-slate-200/80 pb-5 mb-6 ${className}`}>
      <div className="space-y-1 min-w-0 flex-1">
        {breadcrumbs && (
          <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span className="text-slate-300">/</span>}
                <span className={idx === breadcrumbs.length - 1 ? 'font-semibold text-slate-900' : ''}>
                  {crumb.label}
                </span>
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
          {status && <StatusBadge status={status as any} size="sm" />}
          {badge}
        </div>

        {subtitle && (
          <p className="text-sm text-slate-500 leading-relaxed max-w-3xl">
            {subtitle}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2.5 shrink-0 flex-wrap sm:pt-1">
        {children}

        {secondaryActions?.map((action, idx) => (
          <button
            key={idx}
            onClick={action.onClick}
            disabled={action.disabled}
            className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-700 text-xs font-medium rounded-lg px-3.5 py-2 hover:bg-slate-50 hover:text-slate-900 shadow-xs transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {action.icon}
            <span>{action.label}</span>
          </button>
        ))}

        {primaryAction && (
          <button
            onClick={primaryAction.onClick}
            disabled={primaryAction.disabled}
            className="inline-flex items-center gap-2 bg-slate-900 text-white text-xs font-semibold rounded-lg px-4 py-2 hover:bg-slate-800 shadow-xs transition active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {primaryAction.icon}
            <span>{primaryAction.label}</span>
          </button>
        )}
      </div>
    </div>
  );
};
