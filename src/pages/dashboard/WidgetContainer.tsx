import React from 'react';
import type { WidgetConfig } from '../../types/dashboard.types';
import { useWidgetRefresh } from '../../hooks/dashboard/useWidgetRefresh';
import { RefreshCw } from 'lucide-react';
import { CardSkeleton } from '../../components/admin/LoadingSkeletons';

export interface WidgetContainerProps {
  config: WidgetConfig;
  children: React.ReactNode;
  onRefresh?: () => Promise<void>;
  isLoading?: boolean;
}

export const WidgetContainer: React.FC<WidgetContainerProps> = ({
  config,
  children,
  onRefresh,
  isLoading = false,
}) => {
  const { isRefreshing, triggerRefresh } = useWidgetRefresh(onRefresh);

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4 hover:border-slate-300 transition-all h-full">
      {/* Widget Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          {config.title}
        </h4>

        {config.isRefreshable && (
          <button
            onClick={triggerRefresh}
            disabled={isRefreshing || isLoading}
            className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition disabled:opacity-50"
            title="Refresh Widget Data"
            aria-label={`Refresh ${config.title}`}
          >
            {isRefreshing ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin text-sky-600" />
            ) : (
              <RefreshCw className="h-3.5 w-3.5" />
            )}
          </button>
        )}
      </div>

      {/* Widget Body Content */}
      <div className="flex-1">
        {isLoading || isRefreshing ? (
          <div className="py-2">
            <CardSkeleton />
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
};
