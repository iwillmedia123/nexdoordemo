import { useOperations } from './useOperations';

export function useOperationsQueue() {
  const { queueItems, isLoading, error, fetchOperationsData, assignTeam } = useOperations();
  return { queueItems, isLoading, error, refreshQueue: fetchOperationsData, assignTeam };
}
