import React from 'react';
import { useDashboard } from '../../hooks/dashboard/useDashboard';
import { useDashboardWidgets } from '../../hooks/dashboard/useDashboardWidgets';
import { DashboardLayout } from './DashboardLayout';
import { DashboardGrid } from './DashboardGrid';

export const ExecutiveDashboardPage: React.FC = () => {
  const { isLoading, refreshDashboard } = useDashboard();
  const { widgets } = useDashboardWidgets();

  return (
    <DashboardLayout onRefreshAll={refreshDashboard} isLoading={isLoading}>
      <DashboardGrid widgets={widgets} onRefreshWidget={async () => refreshDashboard()} />
    </DashboardLayout>
  );
};
