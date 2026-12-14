import { useState, useCallback, useEffect } from 'react';
import type { OperationsQueueItem, OperationsMetrics } from '../../types/operations.types';
import type { AssignTeamDTO } from '../../dto/operations.dto';
import { OperationsQueryService } from '../../services/query/OperationsQueryService';
import { OperationsApplicationService } from '../../services/application/OperationsApplicationService';

const queryService = new OperationsQueryService();
const applicationService = new OperationsApplicationService();

export function useOperations() {
  const [queueItems, setQueueItems] = useState<OperationsQueueItem[]>([]);
  const [metrics, setMetrics] = useState<OperationsMetrics | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOperationsData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [items, met] = await Promise.all([
        queryService.getQueueItems(),
        queryService.getDashboardMetrics(),
      ]);
      setQueueItems(items);
      setMetrics(met);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load operations center.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOperationsData();
  }, [fetchOperationsData]);

  const assignTeam = async (dto: AssignTeamDTO) => {
    await applicationService.assignTeamToOrder(dto);
    await fetchOperationsData();
  };

  return {
    queueItems,
    metrics,
    isLoading,
    error,
    fetchOperationsData,
    assignTeam,
  };
}
