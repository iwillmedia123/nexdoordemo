import { RoleRepository } from '../../repositories/RoleRepository';
import { PermissionRepository } from '../../repositories/PermissionRepository';
import { ApiKeyRepository } from '../../repositories/ApiKeyRepository';
import { WebhookRepository } from '../../repositories/WebhookRepository';
import { SecurityRepository } from '../../repositories/SecurityRepository';
import { SessionManager } from './SessionManager';
import { AuditService } from './AuditService';
import { validateRoleData, validateApiKeyDTO, validateWebhookDTO, validateSecurityPolicyDTO } from '../../validators/security.validator';

import type {
  CreateRoleDTO,
  UpdateRolePermissionsDTO,
  GenerateApiKeyDTO,
  RevokeApiKeyDTO,
  RegisterWebhookDTO,
  TerminateSessionDTO,
  UpdateSecurityPolicyDTO,
} from '../../dto/security.dto';
import type {
  RoleDefinition,
  PermissionMatrixMap,
  ApiKeyRecord,
  WebhookRecord,
  UserSession,
  SecurityPolicyState,
} from '../../types/security.types';

export class SecurityApplicationService {
  private roleRepo: RoleRepository;
  private permissionRepo: PermissionRepository;
  private apiKeyRepo: ApiKeyRepository;
  private webhookRepo: WebhookRepository;
  private securityRepo: SecurityRepository;
  private sessionMgr: SessionManager;
  private auditService: AuditService;

  constructor() {
    this.roleRepo = RoleRepository.getInstance();
    this.permissionRepo = PermissionRepository.getInstance();
    this.apiKeyRepo = ApiKeyRepository.getInstance();
    this.webhookRepo = WebhookRepository.getInstance();
    this.securityRepo = SecurityRepository.getInstance();
    this.sessionMgr = SessionManager.getInstance();
    this.auditService = new AuditService();
  }

  public async createRole(dto: CreateRoleDTO): Promise<RoleDefinition> {
    const errors = validateRoleData(dto);
    if (errors.length > 0) throw new Error(`Role validation failed: ${errors.join(', ')}`);

    const role: RoleDefinition = {
      id: `role_${Date.now()}`,
      name: dto.name,
      code: dto.code,
      level: dto.level as any,
      description: dto.description,
      inheritsFromRoleCode: dto.inheritsFromRoleCode,
      assignedUsersCount: 0,
      isPredefined: false,
    };

    const created = await this.roleRepo.createRole(role);
    await this.auditService.logEvent({
      user: dto.createdBy,
      userRole: 'SUPER_ADMIN',
      action: 'CREATE_ROLE',
      affectedModule: 'security',
      domainCategory: 'authorization',
      targetResource: dto.name,
      result: 'SUCCESS',
    });

    return created;
  }

  public async updatePermission(dto: UpdateRolePermissionsDTO): Promise<PermissionMatrixMap> {
    const updated = await this.permissionRepo.setPermission(dto.roleCode, dto.module, dto.action, dto.isGranted);
    await this.auditService.logEvent({
      user: dto.updatedBy,
      userRole: 'SUPER_ADMIN',
      action: 'UPDATE_PERMISSION_MATRIX',
      affectedModule: 'security',
      domainCategory: 'authorization',
      targetResource: `${dto.roleCode}:${dto.module}:${dto.action} = ${dto.isGranted}`,
      result: 'SUCCESS',
    });
    return updated;
  }

  public async generateApiKey(dto: GenerateApiKeyDTO): Promise<ApiKeyRecord> {
    const errors = validateApiKeyDTO(dto);
    if (errors.length > 0) throw new Error(`API key validation failed: ${errors.join(', ')}`);

    const randomSuffix = Math.random().toString(36).substring(2, 8);
    const created: ApiKeyRecord = {
      id: `key_${Date.now()}`,
      name: dto.name,
      keyPrefix: `nxd_${dto.scope}_${randomSuffix}`,
      keyHash: `hash_${Date.now()}_${randomSuffix}`,
      scope: dto.scope,
      createdDate: new Date().toISOString(),
      expirationDate: new Date(Date.now() + dto.expirationDays * 86400000).toISOString(),
      lastUsedDate: null,
      status: 'ACTIVE',
      usageCount: 0,
    };

    const record = await this.apiKeyRepo.addApiKey(created);
    await this.auditService.logEvent({
      user: dto.createdBy,
      userRole: 'SUPER_ADMIN',
      action: 'GENERATE_API_KEY',
      affectedModule: 'security',
      domainCategory: 'api',
      targetResource: dto.name,
      result: 'SUCCESS',
    });
    return record;
  }

  public async revokeApiKey(dto: RevokeApiKeyDTO): Promise<ApiKeyRecord> {
    const revoked = await this.apiKeyRepo.revokeApiKey(dto.keyId);
    await this.auditService.logEvent({
      user: dto.revokedBy,
      userRole: 'SUPER_ADMIN',
      action: 'REVOKE_API_KEY',
      affectedModule: 'security',
      domainCategory: 'api',
      targetResource: `${revoked.name} (${dto.reason})`,
      result: 'SUCCESS',
    });
    return revoked;
  }

  public async registerWebhook(dto: RegisterWebhookDTO): Promise<WebhookRecord> {
    const errors = validateWebhookDTO(dto);
    if (errors.length > 0) throw new Error(`Webhook validation failed: ${errors.join(', ')}`);

    const webhook: WebhookRecord = {
      id: `whk_${Date.now()}`,
      name: dto.name,
      endpointUrl: dto.endpointUrl,
      secretKey: `whsec_${Math.random().toString(36).substring(2, 12)}`,
      subscribedEvents: dto.subscribedEvents,
      retryPolicy: { maxRetries: dto.maxRetries || 3, backoffMs: 1000 },
      status: 'ACTIVE',
      successCount: 0,
      failureCount: 0,
    };

    const record = await this.webhookRepo.addWebhook(webhook);
    await this.auditService.logEvent({
      user: dto.registeredBy,
      userRole: 'SUPER_ADMIN',
      action: 'REGISTER_WEBHOOK',
      affectedModule: 'security',
      domainCategory: 'webhook',
      targetResource: dto.name,
      result: 'SUCCESS',
    });
    return record;
  }

  public async terminateSession(dto: TerminateSessionDTO): Promise<UserSession> {
    const terminated = await this.sessionMgr.forceTerminateSession(dto.sessionId);
    await this.auditService.logEvent({
      user: dto.terminatedBy,
      userRole: 'SUPER_ADMIN',
      action: 'FORCE_TERMINATE_SESSION',
      affectedModule: 'security',
      domainCategory: 'authentication',
      targetResource: `Session ${dto.sessionId} (${dto.reason})`,
      result: 'SUCCESS',
    });
    return terminated;
  }

  public async updateSecurityPolicy(dto: UpdateSecurityPolicyDTO): Promise<SecurityPolicyState> {
    const errors = validateSecurityPolicyDTO(dto);
    if (errors.length > 0) throw new Error(`Security policy validation failed: ${errors.join(', ')}`);

    const updated = await this.securityRepo.updatePolicy(dto.policy);
    await this.auditService.logEvent({
      user: dto.updatedBy,
      userRole: 'SUPER_ADMIN',
      action: 'UPDATE_SECURITY_POLICY',
      affectedModule: 'security',
      domainCategory: 'security',
      targetResource: 'Security Policy Settings',
      result: 'SUCCESS',
    });
    return updated;
  }
}
