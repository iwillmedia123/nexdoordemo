import React from 'react';
import { Inbox, Plus } from 'lucide-react';
import { AppButton } from '../primitives/AppButton';

export interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  primaryAction?: {
    label: string;
    onClick: () => void;
    icon?: React.ReactNode;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No records found',
  description = 'There are no records matching your current criteria or filter selection.',
  icon,
  primaryAction,
  secondaryAction,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white p-10 text-center ${className}`}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 border border-slate-200 text-slate-500 shadow-xs">
        {icon || <Inbox className="h-6 w-6 text-slate-400" />}
      </div>
      <h3 className="text-sm font-bold text-slate-900">{title}</h3>
      <p className="mt-1 max-w-md text-xs text-slate-500 leading-relaxed">{description}</p>

      {(primaryAction || secondaryAction) && (
        <div className="mt-5 flex items-center gap-2.5">
          {secondaryAction && (
            <AppButton variant="secondary" size="sm" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </AppButton>
          )}
          {primaryAction && (
            <AppButton
              variant="primary"
              size="sm"
              onClick={primaryAction.onClick}
              leftIcon={primaryAction.icon || <Plus className="h-3.5 w-3.5" />}
            >
              {primaryAction.label}
            </AppButton>
          )}
        </div>
      )}
    </div>
  );
};
