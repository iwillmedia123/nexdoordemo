import { RoleRepository } from '../../repositories/RoleRepository';
import { PermissionRepository } from '../../repositories/PermissionRepository';
import { AuditRepository } from '../../repositories/AuditRepository';
import { ApiKeyRepository } from '../../repositories/ApiKeyRepository';
import { WebhookRepository } from '../../repositories/WebhookRepository';
import { SecurityRepository } from '../../repositories/SecurityRepository';
import { SessionManager } from '../application/SessionManager';
import { DEFAULT_COMPLIANCE_ITEMS } from '../../constants/security.constants';
import type {
  RoleDefinition,
  PermissionMatrixMap,
  AuditLogEntry,
  AuditDomainCategory,
  ApiKeyRecord,
  WebhookRecord,
  WebhookDeliveryLog,
  UserSession,
  SecurityPolicyState,
  ComplianceCheckItem,
  SecurityHealthMetrics,
} from '../../types/security.types';

export class SecurityQueryService {
  private roleRepo: RoleRepository;
  private permissionRepo: PermissionRepository;
  private auditRepo: AuditRepository;
  private apiKeyRepo: ApiKeyRepository;
  private webhookRepo: WebhookRepository;
  private securityRepo: SecurityRepository;
  private sessionMgr: SessionManager;

  constructor() {
    this.roleRepo = RoleRepository.getInstance();
    this.permissionRepo = PermissionRepository.getInstance();
    this.auditRepo = AuditRepository.getInstance();
    this.apiKeyRepo = ApiKeyRepository.getInstance();
    this.webhookRepo = WebhookRepository.getInstance();
    this.securityRepo = SecurityRepository.getInstance();
    this.sessionMgr = SessionManager.getInstance();
  }

  public async getRoles(): Promise<RoleDefinition[]> {
    return this.roleRepo.getRoles();
  }

  public async getPermissionMatrix(): Promise<PermissionMatrixMap> {
    return this.permissionRepo.getPermissionMatrix();
  }

  public async getAuditLogs(domainCategory?: AuditDomainCategory): Promise<AuditLogEntry[]> {
    return this.auditRepo.getLogs(domainCategory);
  }

  public async getActiveSessions(): Promise<UserSession[]> {
    return this.sessionMgr.getActiveSessions();
  }

  public async getApiKeys(): Promise<ApiKeyRecord[]> {
    return this.apiKeyRepo.getApiKeys();
  }

  public async getWebhooks(): Promise<WebhookRecord[]> {
    return this.webhookRepo.getWebhooks();
  }

  public async getWebhookDeliveryLogs(webhookId?: string): Promise<WebhookDeliveryLog[]> {
    return this.webhookRepo.getDeliveryLogs(webhookId);
  }

  public async getSecurityPolicy(): Promise<SecurityPolicyState> {
    return this.securityRepo.getPolicy();
  }

  public async getComplianceItems(): Promise<ComplianceCheckItem[]> {
    return JSON.parse(JSON.stringify(DEFAULT_COMPLIANCE_ITEMS));
  }

  public async getHealthMetrics(): Promise<SecurityHealthMetrics> {
    return this.securityRepo.getHealthMetrics();
  }
}
