import { useState, useEffect } from 'react';
import { SecurityQueryService } from '../../services/query/SecurityQueryService';
import { SecurityApplicationService } from '../../services/application/SecurityApplicationService';
import type { RoleDefinition, UserRole } from '../../types/security.types';

export const useRoles = () => {
  const [roles, setRoles] = useState<RoleDefinition[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const queryService = new SecurityQueryService();
  const appService = new SecurityApplicationService();

  const fetchRoles = async () => {
    setIsLoading(true);
    const data = await queryService.getRoles();
    setRoles(data);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const createRole = async (
    name: string,
    code: UserRole,
    level: number,
    description: string,
    inheritsFromRoleCode?: UserRole
  ) => {
    await appService.createRole({
      name,
      code,
      level,
      description,
      inheritsFromRoleCode,
      createdBy: 'Super Admin',
    });
    await fetchRoles();
  };

  return { roles, isLoading, refresh: fetchRoles, createRole };
};
