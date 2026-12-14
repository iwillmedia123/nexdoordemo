import { useState, useEffect } from 'react';
import { CommunicationQueryService } from '../../services/query/CommunicationQueryService';
import type { CommunicationMessage } from '../../types/communication.types';

export const useDeliveries = () => {
  const [history, setHistory] = useState<CommunicationMessage[]>([]);
  const [queue, setQueue] = useState<CommunicationMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const queryService = new CommunicationQueryService();

  const fetchDeliveries = async () => {
    setIsLoading(true);
    const [h, q] = await Promise.all([queryService.getDeliveryHistory(), queryService.getDeliveryQueue()]);
    setHistory(h);
    setQueue(q);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchDeliveries();
  }, []);

  return { history, queue, isLoading, refresh: fetchDeliveries };
};
