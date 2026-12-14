import { useState, useEffect } from 'react';
import { SecurityQueryService } from '../../services/query/SecurityQueryService';
import { SecurityApplicationService } from '../../services/application/SecurityApplicationService';
import type { ApiKeyRecord, ApiKeyScope, WebhookRecord } from '../../types/security.types';

export const useApiKeys = () => {
  const [apiKeys, setApiKeys] = useState<ApiKeyRecord[]>([]);
  const [webhooks, setWebhooks] = useState<WebhookRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const queryService = new SecurityQueryService();
  const appService = new SecurityApplicationService();

  const fetchData = async () => {
    setIsLoading(true);
    const [keys, whs] = await Promise.all([queryService.getApiKeys(), queryService.getWebhooks()]);
    setApiKeys(keys);
    setWebhooks(whs);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const generateApiKey = async (name: string, scope: ApiKeyScope, expirationDays: number = 90) => {
    await appService.generateApiKey({ name, scope, expirationDays, createdBy: 'Super Admin' });
    await fetchData();
  };

  const revokeApiKey = async (keyId: string, reason: string = 'Security Revocation') => {
    await appService.revokeApiKey({ keyId, revokedBy: 'Super Admin', reason });
    await fetchData();
  };

  const registerWebhook = async (name: string, endpointUrl: string, subscribedEvents: string[]) => {
    await appService.registerWebhook({ name, endpointUrl, subscribedEvents, registeredBy: 'Super Admin' });
    await fetchData();
  };

  return { apiKeys, webhooks, isLoading, refresh: fetchData, generateApiKey, revokeApiKey, registerWebhook };
};
