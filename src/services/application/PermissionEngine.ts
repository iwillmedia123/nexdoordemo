import { PermissionRepository } from '../../repositories/PermissionRepository';
import type {
  UserRole,
  PermissionModule,
  PermissionAction,
  PermissionMatrixMap,
} from '../../types/security.types';

export class PermissionEngine {
  private permissionRepo: PermissionRepository;

  constructor() {
    this.permissionRepo = PermissionRepository.getInstance();
  }

  /**
   * Evaluate whether a userRole has permission for a module + action using Hierarchical Role Inheritance
   */
  public async hasPermission(
    userRole: UserRole,
    module: PermissionModule,
    action: PermissionAction
  ): Promise<boolean> {
    const matrix = await this.permissionRepo.getPermissionMatrix();
    return this.evaluatePermissionRecursive(userRole, module, action, matrix);
  }

  private evaluatePermissionRecursive(
    roleCode: UserRole,
    module: PermissionModule,
    action: PermissionAction,
    matrix: PermissionMatrixMap,
    visitedRoles: Set<UserRole> = new Set()
  ): boolean {
    if (visitedRoles.has(roleCode)) return false; // Prevent circular inheritance loops
    visitedRoles.add(roleCode);

    // Direct permission check
    const rolePermissions = matrix[roleCode];
    if (rolePermissions && rolePermissions[module] && rolePermissions[module][action] === true) {
      return true;
    }

    if (roleCode === 'SUPER_ADMIN') return true; // Super Admin override

    // Role inheritance chain check
    if (roleCode === 'ADMINISTRATOR') {
      return this.evaluatePermissionRecursive('OPERATIONS_MANAGER', module, action, matrix, visitedRoles);
    }
    if (roleCode === 'OPERATIONS_MANAGER') {
      return this.evaluatePermissionRecursive('OPERATIONS_EXECUTIVE', module, action, matrix, visitedRoles);
    }
    if (roleCode === 'OPERATIONS_EXECUTIVE') {
      return this.evaluatePermissionRecursive('READ_ONLY', module, action, matrix, visitedRoles);
    }
    if (roleCode === 'TEAM_LEADER') {
      return this.evaluatePermissionRecursive('FIELD_STAFF', module, action, matrix, visitedRoles);
    }

    return false;
  }
}
