import { useState, useEffect } from 'react';
import { ConfigurationQueryService } from '../../services/query/ConfigurationQueryService';
import { ConfigurationApplicationService } from '../../services/application/ConfigurationApplicationService';
import type { BusinessProfileConfig } from '../../types/configuration.types';

export const useBusinessProfile = () => {
  const [profile, setProfile] = useState<BusinessProfileConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const queryService = new ConfigurationQueryService();
  const appService = new ConfigurationApplicationService();

  useEffect(() => {
    queryService.getBusinessProfile().then((data) => {
      setProfile(data);
      setIsLoading(false);
    });
  }, []);

  const updateProfile = async (data: Partial<BusinessProfileConfig>, updatedBy: string = 'Admin User') => {
    const updatedDraft = await appService.updateBusinessProfile({ updatedBy, data });
    setProfile(updatedDraft.businessProfile);
  };

  return { profile, isLoading, updateProfile };
};
