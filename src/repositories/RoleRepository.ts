import type { RoleDefinition, UserRole } from '../types/security.types';
import { PREDEFINED_ROLES } from '../constants/security.constants';

export class RoleRepository {
  private static instance: RoleRepository;
  private roles: RoleDefinition[];

  private constructor() {
    this.roles = JSON.parse(JSON.stringify(PREDEFINED_ROLES));
  }

  public static getInstance(): RoleRepository {
    if (!RoleRepository.instance) {
      RoleRepository.instance = new RoleRepository();
    }
    return RoleRepository.instance;
  }

  public async getRoles(): Promise<RoleDefinition[]> {
    return JSON.parse(JSON.stringify(this.roles));
  }

  public async getRoleByCode(code: UserRole): Promise<RoleDefinition | null> {
    const role = this.roles.find((r) => r.code === code);
    return role ? JSON.parse(JSON.stringify(role)) : null;
  }

  public async createRole(role: RoleDefinition): Promise<RoleDefinition> {
    if (this.roles.some((r) => r.code === role.code)) {
      throw new Error(`Role code '${role.code}' already exists.`);
    }
    this.roles.push(JSON.parse(JSON.stringify(role)));
    return JSON.parse(JSON.stringify(role));
  }

  public async updateRole(code: UserRole, partial: Partial<RoleDefinition>): Promise<RoleDefinition> {
    const index = this.roles.findIndex((r) => r.code === code);
    if (index === -1) {
      throw new Error(`Role '${code}' not found.`);
    }
    this.roles[index] = { ...this.roles[index], ...partial };
    return JSON.parse(JSON.stringify(this.roles[index]));
  }
}
