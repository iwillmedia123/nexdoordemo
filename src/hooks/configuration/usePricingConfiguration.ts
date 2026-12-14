import { useState, useEffect } from 'react';
import { ConfigurationQueryService } from '../../services/query/ConfigurationQueryService';
import { ConfigurationApplicationService } from '../../services/application/ConfigurationApplicationService';
import type { PricingConfig } from '../../types/configuration.types';

export const usePricingConfiguration = () => {
  const [pricingConfig, setPricingConfig] = useState<PricingConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const queryService = new ConfigurationQueryService();
  const appService = new ConfigurationApplicationService();

  useEffect(() => {
    queryService.getPricingConfig().then((data) => {
      setPricingConfig(data);
      setIsLoading(false);
    });
  }, []);

  const updatePricingConfig = async (data: Partial<PricingConfig>, updatedBy: string = 'Admin User') => {
    const updatedDraft = await appService.updatePricingConfig({ updatedBy, data });
    setPricingConfig(updatedDraft.pricing);
  };

  return { pricingConfig, isLoading, updatePricingConfig };
};
