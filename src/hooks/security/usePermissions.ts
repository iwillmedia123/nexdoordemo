import { useState, useEffect } from 'react';
import { SecurityQueryService } from '../../services/query/SecurityQueryService';
import { SecurityApplicationService } from '../../services/application/SecurityApplicationService';
import type { PermissionMatrixMap, UserRole, PermissionModule, PermissionAction } from '../../types/security.types';

export const usePermissions = () => {
  const [matrix, setMatrix] = useState<PermissionMatrixMap | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const queryService = new SecurityQueryService();
  const appService = new SecurityApplicationService();

  const fetchMatrix = async () => {
    setIsLoading(true);
    const data = await queryService.getPermissionMatrix();
    setMatrix(data);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchMatrix();
  }, []);

  const updatePermission = async (
    roleCode: UserRole,
    module: PermissionModule,
    action: PermissionAction,
    isGranted: boolean
  ) => {
    const updated = await appService.updatePermission({
      roleCode,
      module,
      action,
      isGranted,
      updatedBy: 'Super Admin',
    });
    setMatrix(updated);
  };

  return { matrix, isLoading, refresh: fetchMatrix, updatePermission };
};
