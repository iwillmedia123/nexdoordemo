import { useState, useCallback, useEffect } from 'react';
import type { TransitionRecord, AuditLog } from '../../types/order-lifecycle.types';
import { OrderLifecycleQueryService } from '../../services/query/OrderLifecycleQueryService';

const queryService = new OrderLifecycleQueryService();

export function useOrderTimeline(orderId: string) {
  const [transitions, setTransitions] = useState<TransitionRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);

  const fetchTimeline = useCallback(async () => {
    if (!orderId) return;
    const [tList, aList] = await Promise.all([
      queryService.getTransitions(orderId),
      queryService.getAuditLogs(orderId),
    ]);
    setTransitions(tList);
    setAuditLogs(aList);
  }, [orderId]);

  useEffect(() => {
    fetchTimeline();
  }, [fetchTimeline]);

  return {
    transitions,
    auditLogs,
    fetchTimeline,
  };
}
