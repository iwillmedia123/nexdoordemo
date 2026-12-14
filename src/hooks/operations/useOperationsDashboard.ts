import { useOperations } from './useOperations';

export function useOperationsDashboard() {
  const { metrics, isLoading, error, fetchOperationsData } = useOperations();
  return { metrics, isLoading, error, refreshDashboard: fetchOperationsData };
}
