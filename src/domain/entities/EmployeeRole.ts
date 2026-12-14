/**
 * @file EmployeeRole.ts
 * @description EmployeeRole Domain Entity.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { Permission } from '../../shared/enums';
import type { UserRole } from '../../types/security.types';

export interface EmployeeRoleEntity extends BaseEntity {
  name: string;
  roleType: UserRole;
  permissions: Permission[];
}
