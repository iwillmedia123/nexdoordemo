import React, { useState } from 'react';
import { PageHeader } from '../../components/admin/PageHeader';
import { RefreshCw, Calendar, CheckCircle2 } from 'lucide-react';
import { useNotification } from '../../providers/NotificationProvider';

export interface DashboardLayoutProps {
  children: React.ReactNode;
  onRefreshAll: () => void;
  isLoading: boolean;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  onRefreshAll,
  isLoading,
}) => {
  const { addToast } = useNotification();
  const [justRefreshed, setJustRefreshed] = useState(false);

  const handleRefresh = async () => {
    onRefreshAll();
    setJustRefreshed(true);
    addToast({
      type: 'success',
      title: 'Dashboard Refresh Initiated',
      description: 'All executive KPI widgets and platform metrics have been updated.',
      duration: 3000,
    });
    setTimeout(() => setJustRefreshed(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Executive Command Dashboard"
        subtitle="Real-time overview of business performance, operational activity, and platform health."
        primaryAction={{
          label: justRefreshed ? 'Updated' : 'Refresh All',
          onClick: handleRefresh,
          icon: justRefreshed ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-300" />
          ) : (
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          ),
          disabled: isLoading,
        }}
        secondaryActions={[
          {
            label: 'Last 7 Days',
            onClick: () =>
              addToast({
                type: 'info',
                title: 'Time Horizon Selected',
                description: 'Displaying 7-day executive trend metrics',
              }),
            icon: <Calendar className="h-3.5 w-3.5" />,
          },
        ]}
      />

      {/* Main Dashboard Grid Workspace */}
      <div>{children}</div>
    </div>
  );
};
