import React from 'react';
import { useOperations } from '../../hooks/operations/useOperations';
import { OperationsDashboard } from './OperationsDashboard';
import { OperationsWorkspace } from './OperationsWorkspace';
import { HealthIndicator } from '../../components/health/HealthIndicator';
import { AppButton } from '../../components/primitives/AppButton';

export const OperationsCenterPage: React.FC = () => {
  const { queueItems, metrics, isLoading, error, fetchOperationsData, assignTeam } = useOperations();

  const handleAssign = async (orderId: string, teamName: string) => {
    try {
      await assignTeam({ orderId, teamName, assignedBy: 'Command Center Lead' });
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Assign team failed');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-white tracking-wide">Enterprise Operations Command Center</h1>
            <HealthIndicator status="Healthy" label="Operational Queue Active" />
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Real-time command center orchestrating field team dispatch, SLA monitoring, and active order queues.
          </p>
        </div>

        <AppButton variant="secondary" onClick={fetchOperationsData} isLoading={isLoading}>
          🔄 Refresh Command Center
        </AppButton>
      </div>

      {error && <div className="bg-rose-500/10 border border-rose-500/30 p-3 rounded-xl text-rose-400 text-xs">{error}</div>}

      {metrics && <OperationsDashboard metrics={metrics} />}

      {metrics && (
        <OperationsWorkspace
          queueItems={queueItems}
          metrics={metrics}
          onAssignTeam={handleAssign}
        />
      )}
    </div>
  );
};
