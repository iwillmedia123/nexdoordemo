import { useState, useEffect } from 'react';
import { SecurityPolicyEngine } from '../../services/application/SecurityPolicyEngine';
import type { SecurityPolicyState } from '../../types/security.types';

export const useSecurityPolicy = () => {
  const [policy, setPolicy] = useState<SecurityPolicyState | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const engine = new SecurityPolicyEngine();

  useEffect(() => {
    engine.getPolicy().then((p) => {
      setPolicy(p);
      setIsLoading(false);
    });
  }, []);

  return { policy, isLoading };
};
