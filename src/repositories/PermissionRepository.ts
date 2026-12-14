import type {
  PermissionMatrixMap,
  UserRole,
  PermissionModule,
  PermissionAction,
} from '../types/security.types';
import { DEFAULT_PERMISSION_MATRIX } from '../constants/security.constants';

export class PermissionRepository {
  private static instance: PermissionRepository;
  private matrix: PermissionMatrixMap;

  private constructor() {
    this.matrix = JSON.parse(JSON.stringify(DEFAULT_PERMISSION_MATRIX));
  }

  public static getInstance(): PermissionRepository {
    if (!PermissionRepository.instance) {
      PermissionRepository.instance = new PermissionRepository();
    }
    return PermissionRepository.instance;
  }

  public async getPermissionMatrix(): Promise<PermissionMatrixMap> {
    return JSON.parse(JSON.stringify(this.matrix));
  }

  public async setPermission(
    roleCode: UserRole,
    module: PermissionModule,
    action: PermissionAction,
    isGranted: boolean
  ): Promise<PermissionMatrixMap> {
    if (!this.matrix[roleCode]) {
      this.matrix[roleCode] = {} as any;
    }
    if (!this.matrix[roleCode][module]) {
      this.matrix[roleCode][module] = {} as any;
    }

    this.matrix[roleCode][module][action] = isGranted;
    return JSON.parse(JSON.stringify(this.matrix));
  }
}
