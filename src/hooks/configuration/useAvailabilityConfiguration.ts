import { useState, useEffect } from 'react';
import { ConfigurationQueryService } from '../../services/query/ConfigurationQueryService';
import { ConfigurationApplicationService } from '../../services/application/ConfigurationApplicationService';
import type { AvailabilityConfig } from '../../types/configuration.types';

export const useAvailabilityConfiguration = () => {
  const [availabilityConfig, setAvailabilityConfig] = useState<AvailabilityConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const queryService = new ConfigurationQueryService();
  const appService = new ConfigurationApplicationService();

  useEffect(() => {
    queryService.getAvailabilityConfig().then((data) => {
      setAvailabilityConfig(data);
      setIsLoading(false);
    });
  }, []);

  const updateAvailabilityConfig = async (data: Partial<AvailabilityConfig>, updatedBy: string = 'Admin User') => {
    const updatedDraft = await appService.updateAvailabilityConfig({ updatedBy, data });
    setAvailabilityConfig(updatedDraft.availability);
  };

  return { availabilityConfig, isLoading, updateAvailabilityConfig };
};
