import { useState, useEffect, useCallback } from 'react';
import { SecurityQueryService } from '../../services/query/SecurityQueryService';
import { SecurityApplicationService } from '../../services/application/SecurityApplicationService';
import type { SecurityHealthMetrics, SecurityPolicyState, ComplianceCheckItem } from '../../types/security.types';

export const useSecurity = () => {
  const [metrics, setMetrics] = useState<SecurityHealthMetrics | null>(null);
  const [policy, setPolicy] = useState<SecurityPolicyState | null>(null);
  const [complianceItems, setComplianceItems] = useState<ComplianceCheckItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const queryService = new SecurityQueryService();
  const appService = new SecurityApplicationService();

  const fetchSecurityOverview = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const [m, p, c] = await Promise.all([
        queryService.getHealthMetrics(),
        queryService.getSecurityPolicy(),
        queryService.getComplianceItems(),
      ]);
      setMetrics(m);
      setPolicy(p);
      setComplianceItems(c);
    } catch (err: any) {
      setError(err.message || 'Failed to load security overview');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSecurityOverview();
  }, [fetchSecurityOverview]);

  const updatePolicy = async (partial: Partial<SecurityPolicyState>, updatedBy: string = 'Super Admin') => {
    try {
      setError(null);
      const updated = await appService.updateSecurityPolicy({ updatedBy, policy: partial });
      setPolicy(updated);
    } catch (err: any) {
      setError(err.message || 'Failed to update security policy');
    }
  };

  return { metrics, policy, complianceItems, isLoading, error, refresh: fetchSecurityOverview, updatePolicy };
};
