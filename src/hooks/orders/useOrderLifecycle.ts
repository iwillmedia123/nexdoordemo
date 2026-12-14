import { useState, useCallback, useEffect } from 'react';
import type { OrderLifecycleState } from '../../types/order-lifecycle.types';
import type { TransitionOrderDTO, CollectPaymentDTO } from '../../dto/order-lifecycle.dto';
import { OrderLifecycleQueryService } from '../../services/query/OrderLifecycleQueryService';
import { OrderLifecycleApplicationService } from '../../services/application/OrderLifecycleApplicationService';

const queryService = new OrderLifecycleQueryService();
const applicationService = new OrderLifecycleApplicationService();

export function useOrderLifecycle() {
  const [orders, setOrders] = useState<OrderLifecycleState[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await queryService.getOrders();
      setOrders(res);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load order lifecycle data.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const transitionOrder = async (dto: TransitionOrderDTO, isForceOverride: boolean = false) => {
    await applicationService.transitionOrder(dto, isForceOverride);
    await fetchOrders();
  };

  const collectPayment = async (dto: CollectPaymentDTO) => {
    await applicationService.collectPayment(dto);
    await fetchOrders();
  };

  return {
    orders,
    isLoading,
    error,
    fetchOrders,
    transitionOrder,
    collectPayment,
  };
}
