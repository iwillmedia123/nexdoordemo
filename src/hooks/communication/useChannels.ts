import { useState, useEffect } from 'react';
import { CommunicationQueryService } from '../../services/query/CommunicationQueryService';
import { CommunicationApplicationService } from '../../services/application/CommunicationApplicationService';
import type { ChannelProviderConfig, ProviderHealthStatus } from '../../types/communication.types';

export const useChannels = () => {
  const [providers, setProviders] = useState<ChannelProviderConfig[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const queryService = new CommunicationQueryService();
  const appService = new CommunicationApplicationService();

  const fetchProviders = async () => {
    setIsLoading(true);
    const data = await queryService.getChannelProviders();
    setProviders(data);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchProviders();
  }, []);

  const updateHealth = async (providerId: string, status: ProviderHealthStatus, latencyMs?: number) => {
    await appService.updateProviderHealth({ providerId, status, latencyMs });
    await fetchProviders();
  };

  return { providers, isLoading, refresh: fetchProviders, updateHealth };
};
