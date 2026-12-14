import { useState, useEffect } from 'react';
import { CommunicationQueryService } from '../../services/query/CommunicationQueryService';
import { CommunicationApplicationService } from '../../services/application/CommunicationApplicationService';
import type { NotificationTemplate, CommunicationEventCode, CommunicationChannel } from '../../types/communication.types';

export const useTemplates = () => {
  const [templates, setTemplates] = useState<NotificationTemplate[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const queryService = new CommunicationQueryService();
  const appService = new CommunicationApplicationService();

  const fetchTemplates = async () => {
    setIsLoading(true);
    const data = await queryService.getTemplates();
    setTemplates(data);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  const createTemplate = async (
    eventCode: CommunicationEventCode,
    channel: CommunicationChannel,
    name: string,
    bodyPattern: string,
    placeholders: string[],
    subject?: string
  ) => {
    await appService.createTemplate({ eventCode, channel, name, bodyPattern, placeholders, subject });
    await fetchTemplates();
  };

  return { templates, isLoading, refresh: fetchTemplates, createTemplate };
};
