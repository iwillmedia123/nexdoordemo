import type {
  RoleDefinition,
  PermissionModule,
  PermissionAction,
  PermissionMatrixMap,
  SecurityPolicyState,
  ComplianceCheckItem,
} from '../types/security.types';

export const PREDEFINED_ROLES: RoleDefinition[] = [
  {
    id: 'role_super_admin',
    name: 'Super Admin',
    code: 'SUPER_ADMIN',
    level: 1,
    description: 'Unrestricted root governance across all platform modules, configuration, and security controls.',
    assignedUsersCount: 2,
    isPredefined: true,
  },
  {
    id: 'role_administrator',
    name: 'Administrator',
    code: 'ADMINISTRATOR',
    level: 2,
    description: 'Full operational & catalog management authority; inherits Operations Manager permissions.',
    inheritsFromRoleCode: 'OPERATIONS_MANAGER',
    assignedUsersCount: 5,
    isPredefined: true,
  },
  {
    id: 'role_ops_manager',
    name: 'Operations Manager',
    code: 'OPERATIONS_MANAGER',
    level: 3,
    description: 'Manages dispatch queues, team assignments & availability; inherits Operations Executive permissions.',
    inheritsFromRoleCode: 'OPERATIONS_EXECUTIVE',
    assignedUsersCount: 8,
    isPredefined: true,
  },
  {
    id: 'role_ops_executive',
    name: 'Operations Executive',
    code: 'OPERATIONS_EXECUTIVE',
    level: 4,
    description: 'Daily order lifecycle tracking and customer dispatch coordination.',
    inheritsFromRoleCode: 'READ_ONLY',
    assignedUsersCount: 15,
    isPredefined: true,
  },
  {
    id: 'role_team_leader',
    name: 'Team Leader',
    code: 'TEAM_LEADER',
    level: 5,
    description: 'Field service team leader managing active job execution and status completion.',
    inheritsFromRoleCode: 'FIELD_STAFF',
    assignedUsersCount: 12,
    isPredefined: true,
  },
  {
    id: 'role_field_staff',
    name: 'Field Staff',
    code: 'FIELD_STAFF',
    level: 6,
    description: 'Service technician executing cleaning tasks in the field.',
    assignedUsersCount: 45,
    isPredefined: true,
  },
  {
    id: 'role_read_only',
    name: 'Read Only',
    code: 'READ_ONLY',
    level: 7,
    description: 'Audit & reporting access with view-only permissions across non-sensitive modules.',
    assignedUsersCount: 4,
    isPredefined: true,
  },
];

export const ALL_PERMISSION_MODULES: PermissionModule[] = [
  'dashboard',
  'services',
  'categories',
  'attributes',
  'packages',
  'pricing',
  'availability',
  'booking',
  'orders',
  'operations',
  'configuration',
  'security',
  'communication',
  'reports',
];

export const ALL_PERMISSION_ACTIONS: PermissionAction[] = ['view', 'create', 'update', 'delete', 'approve', 'export'];

// Base Default Permission Matrix for Roles
export const DEFAULT_PERMISSION_MATRIX: PermissionMatrixMap = {
  SUPER_ADMIN: ALL_PERMISSION_MODULES.reduce((acc, mod) => {
    acc[mod] = { view: true, create: true, update: true, delete: true, approve: true, export: true };
    return acc;
  }, {} as Record<PermissionModule, Record<PermissionAction, boolean>>),

  ADMINISTRATOR: ALL_PERMISSION_MODULES.reduce((acc, mod) => {
    acc[mod] = {
      view: true,
      create: mod !== 'security',
      update: mod !== 'security',
      delete: mod !== 'security' && mod !== 'configuration',
      approve: true,
      export: true,
    };
    return acc;
  }, {} as Record<PermissionModule, Record<PermissionAction, boolean>>),

  OPERATIONS_MANAGER: ALL_PERMISSION_MODULES.reduce((acc, mod) => {
    const isOpsMod = ['dashboard', 'booking', 'orders', 'operations', 'availability', 'services', 'reports'].includes(mod);
    acc[mod] = {
      view: true,
      create: isOpsMod,
      update: isOpsMod,
      delete: false,
      approve: isOpsMod,
      export: true,
    };
    return acc;
  }, {} as Record<PermissionModule, Record<PermissionAction, boolean>>),

  OPERATIONS_EXECUTIVE: ALL_PERMISSION_MODULES.reduce((acc, mod) => {
    const isExecMod = ['dashboard', 'orders', 'operations', 'booking'].includes(mod);
    acc[mod] = {
      view: true,
      create: isExecMod,
      update: isExecMod,
      delete: false,
      approve: false,
      export: false,
    };
    return acc;
  }, {} as Record<PermissionModule, Record<PermissionAction, boolean>>),

  TEAM_LEADER: ALL_PERMISSION_MODULES.reduce((acc, mod) => {
    const isField = ['orders', 'operations'].includes(mod);
    acc[mod] = {
      view: isField || mod === 'dashboard',
      create: false,
      update: isField,
      delete: false,
      approve: false,
      export: false,
    };
    return acc;
  }, {} as Record<PermissionModule, Record<PermissionAction, boolean>>),

  FIELD_STAFF: ALL_PERMISSION_MODULES.reduce((acc, mod) => {
    acc[mod] = {
      view: mod === 'orders',
      create: false,
      update: mod === 'orders',
      delete: false,
      approve: false,
      export: false,
    };
    return acc;
  }, {} as Record<PermissionModule, Record<PermissionAction, boolean>>),

  READ_ONLY: ALL_PERMISSION_MODULES.reduce((acc, mod) => {
    acc[mod] = {
      view: mod !== 'security',
      create: false,
      update: false,
      delete: false,
      approve: false,
      export: mod === 'reports',
    };
    return acc;
  }, {} as Record<PermissionModule, Record<PermissionAction, boolean>>),
};

export const DEFAULT_SECURITY_POLICY: SecurityPolicyState = {
  sessionTimeoutMinutes: 30,
  failedLoginLockoutThreshold: 5,
  lockoutDurationMinutes: 15,
  apiKeyMaxDurationDays: 180,
  mfaRequiredForAdmin: true,
  breakGlassEnabled: true,
  rateLimits: {
    publicApiLimitPerMin: 100,
    guestTrackingLimitPerMin: 30,
    adminLimitPerMin: 1000,
    webhookLimitPerMin: 500,
  },
};

export const DEFAULT_COMPLIANCE_ITEMS: ComplianceCheckItem[] = [
  {
    id: 'comp_soc2_1',
    framework: 'SOC2',
    requirementName: 'CC6.1 Logical Access Controls & Multi-Factor Auth',
    status: 'COMPLIANT',
    lastAuditedDate: '2026-08-01',
    details: 'RBAC PermissionEngine and MFA Policy active across all admin sessions.',
  },
  {
    id: 'comp_soc2_2',
    framework: 'SOC2',
    requirementName: 'CC6.8 System Operations Audit Logging',
    status: 'COMPLIANT',
    lastAuditedDate: '2026-08-01',
    details: 'Domain-categorized audit logger recording 100% of administrative mutations.',
  },
  {
    id: 'comp_gdpr_1',
    framework: 'GDPR',
    requirementName: 'Article 32 Security of Personal Processing',
    status: 'COMPLIANT',
    lastAuditedDate: '2026-07-28',
    details: 'Data isolation & RBAC restricting customer PII access to authorized roles.',
  },
  {
    id: 'comp_iso_1',
    framework: 'ISO27001',
    requirementName: 'A.9.2 Access Rights Management & Revocation',
    status: 'COMPLIANT',
    lastAuditedDate: '2026-08-05',
    details: 'Instant session termination and API key revocation capabilities active.',
  },
];
