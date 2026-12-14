import React from 'react';
import type { OperationsMetrics } from '../../types/operations.types';
import { MetricCard } from '../../components/composites/MetricCard';

export interface OperationsDashboardProps {
  metrics: OperationsMetrics;
}

export const OperationsDashboard: React.FC<OperationsDashboardProps> = ({ metrics }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard
        title="Today's Bookings"
        value={metrics.todaysBookingsCount}
        subtitle="Scheduled appointments"
      />
      <MetricCard
        title="Pending Assign"
        value={metrics.ordersAwaitingAssignmentCount}
        subtitle="Requires team dispatch"
        change="Urgent"
        trend="down"
      />
      <MetricCard
        title="Orders In Progress"
        value={metrics.ordersInProgressCount}
        subtitle="Active on field"
      />
      <MetricCard
        title="Teams Available"
        value={metrics.teamsAvailableCount}
        subtitle="Ready mobile crews"
        change="Optimal"
        trend="up"
      />
    </div>
  );
};
