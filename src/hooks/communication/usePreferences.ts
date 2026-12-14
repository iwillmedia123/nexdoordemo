import { useState, useEffect } from 'react';
import { CommunicationQueryService } from '../../services/query/CommunicationQueryService';
import { CommunicationApplicationService } from '../../services/application/CommunicationApplicationService';
import type { RecipientPreference, CommunicationChannel } from '../../types/communication.types';

export const usePreferences = (recipient: string = 'guest@nexdoor.in') => {
  const [preference, setPreference] = useState<RecipientPreference | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const queryService = new CommunicationQueryService();
  const appService = new CommunicationApplicationService();

  const fetchPreference = async () => {
    setIsLoading(true);
    const pref = await queryService.getRecipientPreference(recipient);
    setPreference(pref);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchPreference();
  }, [recipient]);

  const updateOptIn = async (channel: CommunicationChannel, optedIn: boolean) => {
    const updated = await appService.updateRecipientPreference({ recipientId: recipient, channel, optedIn });
    setPreference(updated);
  };

  return { preference, isLoading, refresh: fetchPreference, updateOptIn };
};
