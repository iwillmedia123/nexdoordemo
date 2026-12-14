import type {
  UserRole,
  PermissionModule,
  PermissionAction,
  ApiKeyScope,
  AuditDomainCategory,
  AuditResult,
  SecurityPolicyState,
} from '../types/security.types';

export interface CreateRoleDTO {
  name: string;
  code: UserRole;
  level: number;
  description: string;
  inheritsFromRoleCode?: UserRole;
  createdBy: string;
}

export interface UpdateRolePermissionsDTO {
  roleCode: UserRole;
  module: PermissionModule;
  action: PermissionAction;
  isGranted: boolean;
  updatedBy: string;
}

export interface GenerateApiKeyDTO {
  name: string;
  scope: ApiKeyScope;
  expirationDays: number;
  createdBy: string;
}

export interface RevokeApiKeyDTO {
  keyId: string;
  revokedBy: string;
  reason: string;
}

export interface RegisterWebhookDTO {
  name: string;
  endpointUrl: string;
  subscribedEvents: string[];
  maxRetries?: number;
  registeredBy: string;
}

export interface LogAuditEventDTO {
  user: string;
  userRole: UserRole;
  action: string;
  affectedModule: PermissionModule | 'system';
  domainCategory: AuditDomainCategory;
  targetResource?: string;
  beforeValue?: string;
  afterValue?: string;
  ipAddress?: string;
  result: AuditResult;
}

export interface TerminateSessionDTO {
  sessionId: string;
  terminatedBy: string;
  reason: string;
}

export interface UpdateSecurityPolicyDTO {
  updatedBy: string;
  policy: Partial<SecurityPolicyState>;
}
