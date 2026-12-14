import { useState, useEffect, useCallback } from 'react';
import { SecurityQueryService } from '../../services/query/SecurityQueryService';
import type { AuditLogEntry, AuditDomainCategory } from '../../types/security.types';

export const useAuditLogs = (initialDomain?: AuditDomainCategory) => {
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);
  const [selectedDomain, setSelectedDomain] = useState<AuditDomainCategory | undefined>(initialDomain);
  const [isLoading, setIsLoading] = useState(true);

  const queryService = new SecurityQueryService();

  const fetchLogs = useCallback(async (domain?: AuditDomainCategory) => {
    setIsLoading(true);
    const data = await queryService.getAuditLogs(domain);
    setLogs(data);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchLogs(selectedDomain);
  }, [selectedDomain, fetchLogs]);

  return { logs, selectedDomain, setSelectedDomain, isLoading, refresh: () => fetchLogs(selectedDomain) };
};
