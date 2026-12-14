export type UserRole =
  | 'SUPER_ADMIN'
  | 'ADMINISTRATOR'
  | 'OPERATIONS_MANAGER'
  | 'OPERATIONS_EXECUTIVE'
  | 'TEAM_LEADER'
  | 'FIELD_STAFF'
  | 'READ_ONLY'
  | 'CUSTOM';

export type RoleLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface RoleDefinition {
  id: string;
  name: string;
  code: UserRole;
  level: RoleLevel;
  description: string;
  inheritsFromRoleCode?: UserRole;
  assignedUsersCount: number;
  isPredefined: boolean;
}

export type PermissionModule =
  | 'dashboard'
  | 'services'
  | 'categories'
  | 'attributes'
  | 'packages'
  | 'pricing'
  | 'availability'
  | 'booking'
  | 'orders'
  | 'operations'
  | 'configuration'
  | 'security'
  | 'communication'
  | 'reports';

export type PermissionAction = 'view' | 'create' | 'update' | 'delete' | 'approve' | 'export';

export interface PermissionRule {
  id: string;
  roleCode: UserRole;
  module: PermissionModule;
  action: PermissionAction;
  isGranted: boolean;
}

export type PermissionMatrixMap = Record<
  string,
  Record<PermissionModule, Record<PermissionAction, boolean>>
>;

export type AuditDomainCategory =
  | 'configuration'
  | 'security'
  | 'authentication'
  | 'authorization'
  | 'booking'
  | 'pricing'
  | 'availability'
  | 'communication'
  | 'api'
  | 'webhook'
  | 'system';

export type AuditResult = 'SUCCESS' | 'WARNING' | 'DENIED';

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  user: string;
  userRole: UserRole;
  action: string;
  affectedModule: PermissionModule | 'system';
  domainCategory: AuditDomainCategory;
  targetResource?: string;
  beforeValue?: string;
  afterValue?: string;
  ipAddress: string;
  result: AuditResult;
}

export type SessionStatus = 'ACTIVE' | 'EXPIRED' | 'TERMINATED';

export interface UserSession {
  id: string;
  userId: string;
  userEmail: string;
  userRole: UserRole;
  ipAddress: string;
  userAgent: string;
  deviceType: 'DESKTOP' | 'MOBILE' | 'TABLET';
  location: string;
  loginTime: string;
  lastActiveTime: string;
  status: SessionStatus;
  mfaVerified: boolean;
}

export type ApiKeyStatus = 'ACTIVE' | 'REVOKED' | 'EXPIRED';
export type ApiKeyScope = 'read_only' | 'full_access' | 'booking_api' | 'webhook_receiver';

export interface ApiKeyRecord {
  id: string;
  name: string;
  keyPrefix: string;
  keyHash: string;
  scope: ApiKeyScope;
  createdDate: string;
  expirationDate: string;
  lastUsedDate: string | null;
  status: ApiKeyStatus;
  usageCount: number;
}

export type WebhookStatus = 'ACTIVE' | 'PAUSED' | 'FAILED';

export interface WebhookRecord {
  id: string;
  name: string;
  endpointUrl: string;
  secretKey: string;
  subscribedEvents: string[];
  retryPolicy: {
    maxRetries: number;
    backoffMs: number;
  };
  status: WebhookStatus;
  successCount: number;
  failureCount: number;
}

export interface WebhookDeliveryLog {
  id: string;
  webhookId: string;
  event: string;
  timestamp: string;
  statusCode: number;
  responseMs: number;
  status: 'SUCCESS' | 'FAILED';
}

export interface RateLimitConfig {
  publicApiLimitPerMin: number;
  guestTrackingLimitPerMin: number;
  adminLimitPerMin: number;
  webhookLimitPerMin: number;
}

export interface SecurityPolicyState {
  sessionTimeoutMinutes: number;
  failedLoginLockoutThreshold: number;
  lockoutDurationMinutes: number;
  apiKeyMaxDurationDays: number;
  mfaRequiredForAdmin: boolean;
  breakGlassEnabled: boolean;
  rateLimits: RateLimitConfig;
}

export interface ComplianceCheckItem {
  id: string;
  framework: 'SOC2' | 'GDPR' | 'ISO27001' | 'PCI_DSS';
  requirementName: string;
  status: 'COMPLIANT' | 'NEEDS_ATTENTION' | 'NON_COMPLIANT';
  lastAuditedDate: string;
  details: string;
}

export interface SecurityHealthMetrics {
  securityScore: number;
  activeSessionsCount: number;
  failedLogins24h: number;
  deniedAccessEvents24h: number;
  activeApiKeysCount: number;
  activeWebhooksCount: number;
  compliancePassRate: number;
}
