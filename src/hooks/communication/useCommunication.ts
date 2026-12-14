import { useState, useEffect, useCallback } from 'react';
import { CommunicationQueryService } from '../../services/query/CommunicationQueryService';
import { CommunicationApplicationService } from '../../services/application/CommunicationApplicationService';
import type { CommunicationHealthMetrics, CommunicationEventCode, CommunicationChannel } from '../../types/communication.types';

export const useCommunication = () => {
  const [metrics, setMetrics] = useState<CommunicationHealthMetrics | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const queryService = new CommunicationQueryService();
  const appService = new CommunicationApplicationService();

  const fetchMetrics = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await queryService.getHealthMetrics();
      setMetrics(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load communication metrics');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMetrics();
  }, [fetchMetrics]);

  const dispatchNotification = async (
    eventCode: CommunicationEventCode,
    recipient: string,
    payload: Record<string, any>,
    channel?: CommunicationChannel
  ) => {
    try {
      setError(null);
      const result = await appService.dispatchNotification({ eventCode, recipient, channel, payload });
      await fetchMetrics();
      return result;
    } catch (err: any) {
      setError(err.message || 'Failed to dispatch notification');
      throw err;
    }
  };

  return { metrics, isLoading, error, refresh: fetchMetrics, dispatchNotification };
};
