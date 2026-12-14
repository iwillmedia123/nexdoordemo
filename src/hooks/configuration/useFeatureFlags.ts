import { useState, useEffect } from 'react';
import { ConfigurationQueryService } from '../../services/query/ConfigurationQueryService';
import { ConfigurationApplicationService } from '../../services/application/ConfigurationApplicationService';
import type { FeatureFlagsConfig } from '../../types/configuration.types';

export const useFeatureFlags = () => {
  const [featureFlags, setFeatureFlags] = useState<FeatureFlagsConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const queryService = new ConfigurationQueryService();
  const appService = new ConfigurationApplicationService();

  useEffect(() => {
    queryService.getFeatureFlags().then((data) => {
      setFeatureFlags(data);
      setIsLoading(false);
    });
  }, []);

  const updateFeatureFlags = async (data: Partial<FeatureFlagsConfig>, updatedBy: string = 'Admin User') => {
    const updatedDraft = await appService.updateFeatureFlags({ updatedBy, data });
    setFeatureFlags(updatedDraft.featureFlags);
  };

  return { featureFlags, isLoading, updateFeatureFlags };
};
