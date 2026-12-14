import { useState, useCallback, useEffect } from 'react';
import type { ExecutiveSummaryMetrics, HealthStatusMetrics } from '../../types/dashboard.types';
import { DashboardQueryService } from '../../services/query/DashboardQueryService';

const queryService = new DashboardQueryService();

export function useDashboard() {
  const [metrics, setMetrics] = useState<ExecutiveSummaryMetrics | null>(null);
  const [health, setHealth] = useState<HealthStatusMetrics | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchDashboardData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [m, h] = await Promise.all([
        queryService.getExecutiveMetrics(),
        queryService.getHealthMetrics(),
      ]);
      setMetrics(m);
      setHealth(h);
    } catch (err: unknown) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  return {
    metrics,
    health,
    isLoading,
    refreshDashboard: fetchDashboardData,
  };
}
