import { useState, useCallback } from 'react';
import { PermissionEngine } from '../../services/application/PermissionEngine';
import type { UserRole, PermissionModule, PermissionAction } from '../../types/security.types';

export const usePermission = (userRole: UserRole = 'SUPER_ADMIN') => {
  const [engine] = useState(() => new PermissionEngine());

  const can = useCallback(
    async (module: PermissionModule, action: PermissionAction): Promise<boolean> => {
      return engine.hasPermission(userRole, module, action);
    },
    [engine, userRole]
  );

  return { can, userRole };
};
