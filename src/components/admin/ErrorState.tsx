import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { AppButton } from '../primitives/AppButton';

export interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  supportContact?: string;
  className?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Unable to load workspace data',
  description = 'An unexpected issue occurred while loading this section. Please try refreshing or contact system support.',
  onRetry,
  supportContact = 'admin-support@nexdoor.com',
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border border-rose-200 bg-rose-50/50 p-10 text-center ${className}`}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-100 border border-rose-200 text-rose-600 shadow-xs">
        <AlertCircle className="h-6 w-6 text-rose-600" />
      </div>
      <h3 className="text-sm font-bold text-slate-900">{title}</h3>
      <p className="mt-1 max-w-md text-xs text-slate-600 leading-relaxed">{description}</p>

      {supportContact && (
        <span className="mt-2 text-[11px] text-slate-500 font-mono">Contact: {supportContact}</span>
      )}

      {onRetry && (
        <div className="mt-5">
          <AppButton
            variant="danger"
            size="sm"
            onClick={onRetry}
            leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
          >
            Retry Connection
          </AppButton>
        </div>
      )}
    </div>
  );
};
