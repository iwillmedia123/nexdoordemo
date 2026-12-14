import { useState, useEffect } from 'react';
import { SecurityQueryService } from '../../services/query/SecurityQueryService';
import { SecurityApplicationService } from '../../services/application/SecurityApplicationService';
import type { UserSession } from '../../types/security.types';

export const useSessions = () => {
  const [sessions, setSessions] = useState<UserSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const queryService = new SecurityQueryService();
  const appService = new SecurityApplicationService();

  const fetchSessions = async () => {
    setIsLoading(true);
    const data = await queryService.getActiveSessions();
    setSessions(data);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const terminateSession = async (sessionId: string, reason: string = 'Admin Security Action') => {
    await appService.terminateSession({ sessionId, terminatedBy: 'Super Admin', reason });
    await fetchSessions();
  };

  return { sessions, isLoading, refresh: fetchSessions, terminateSession };
};
