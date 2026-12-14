import React, { Suspense } from 'react';
import type { WidgetConfig } from '../../types/dashboard.types';
import { WidgetContainer } from './WidgetContainer';
import { WIDGET_COMPONENT_MAP } from './WidgetRegistry';
import { Spinner } from '../../components/admin/LoadingSkeletons';
import { OrderActivityTableWidget } from '../../widgets/OrderActivityTableWidget';
import { QuickActionsWidget } from '../../widgets/QuickActionsWidget';
import {
  TrendingUp,
  Activity,
  Layers,
  ShieldCheck,
  Zap,
  BarChart3,
  ClipboardList,
} from 'lucide-react';

export interface DashboardGridProps {
  widgets: WidgetConfig[];
  onRefreshWidget?: (widgetId: string) => Promise<void>;
}

export const DashboardGrid: React.FC<DashboardGridProps> = ({ widgets, onRefreshWidget }) => {
  const getWidget = (id: string) => widgets.find((w) => w.id === id);

  const renderWidget = (widgetId: string) => {
    const config = getWidget(widgetId);
    if (!config) return null;

    const WidgetComponent = WIDGET_COMPONENT_MAP[config.id];

    return (
      <WidgetContainer
        key={config.id}
        config={config}
        onRefresh={onRefreshWidget ? () => onRefreshWidget(config.id) : undefined}
      >
        {WidgetComponent ? (
          <Suspense
            fallback={
              <div className="py-6 flex justify-center items-center">
                <Spinner size="md" />
              </div>
            }
          >
            <WidgetComponent />
          </Suspense>
        ) : (
          <div className="text-xs text-slate-400 italic">Widget component not registered</div>
        )}
      </WidgetContainer>
    );
  };

  return (
    <div className="space-y-8 w-full">
      {/* SECTION A — EXECUTIVE OVERVIEW */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 border-b border-slate-200/80 pb-2">
          <Zap className="h-4 w-4 text-sky-600" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Executive Overview
          </h3>
        </div>

        {/* Primary KPIs (4 cols) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {renderWidget('today_bookings')}
          {renderWidget('revenue')}
          {renderWidget('pending_confirmations')}
          {renderWidget('active_orders')}
        </div>

        {/* Performance Metrics (4 cols) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
          {renderWidget('completed_orders')}
          {renderWidget('cancelled_orders')}
          {renderWidget('pending_balance')}
          {renderWidget('avg_booking')}
        </div>
      </section>

      {/* SECTION B — PERFORMANCE ANALYTICS */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 border-b border-slate-200/80 pb-2">
          <BarChart3 className="h-4 w-4 text-emerald-600" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Performance Analytics
          </h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {renderWidget('revenue_trend')}
          {renderWidget('booking_trend')}
        </div>
      </section>

      {/* SECTION C — OPERATIONS COMMAND AREA */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 border-b border-slate-200/80 pb-2">
          <Activity className="h-4 w-4 text-indigo-600" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Operational Command Area
          </h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left: Operational Snapshot */}
          <div className="space-y-4">
            {renderWidget('team_utilization')}
            {renderWidget('available_slots')}
          </div>
          {/* Right: Attention Required */}
          <div className="space-y-4">
            {renderWidget('delayed_orders')}
            {renderWidget('pending_confirmations')}
          </div>
        </div>
      </section>

      {/* SECTION D — RECENT ORDER ACTIVITY TABLE */}
      <section className="space-y-3">
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
          <div className="flex items-center gap-2">
            <ClipboardList className="h-4 w-4 text-sky-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Recent Order Activity
            </h3>
          </div>
          <span className="text-xs text-slate-500 font-medium hidden sm:inline">
            Real-time fulfillment and lifecycle stream
          </span>
        </div>
        <OrderActivityTableWidget />
      </section>

      {/* SECTION E — BUSINESS INSIGHTS */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 border-b border-slate-200/80 pb-2">
          <Layers className="h-4 w-4 text-amber-600" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Business Insights
          </h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {renderWidget('top_services')}
          {renderWidget('top_categories')}
        </div>
      </section>

      {/* SECTION F — QUICK ACTIONS */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 border-b border-slate-200/80 pb-2">
          <TrendingUp className="h-4 w-4 text-slate-700" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Quick Actions
          </h3>
        </div>
        <QuickActionsWidget />
      </section>

      {/* SECTION G — PLATFORM HEALTH */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 border-b border-slate-200/80 pb-2">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Platform Engine Infrastructure Health
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {renderWidget('health_status')}
        </div>
      </section>
    </div>
  );
};
