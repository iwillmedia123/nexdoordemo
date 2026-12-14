import type { AuditLogEntry, AuditDomainCategory } from '../types/security.types';

export class AuditRepository {
  private static instance: AuditRepository;
  private logs: AuditLogEntry[] = [];

  private constructor() {
    // Initial baseline audit entries
    this.logs = [
      {
        id: 'aud_101',
        timestamp: new Date().toISOString(),
        user: 'admin@nexdoor.in',
        userRole: 'SUPER_ADMIN',
        action: 'UPDATE_PLATFORM_CONFIG',
        affectedModule: 'configuration',
        domainCategory: 'configuration',
        targetResource: 'GST Rate -> 18%',
        ipAddress: '192.168.1.100',
        result: 'SUCCESS',
      },
      {
        id: 'aud_102',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        user: 'ops_mgr@nexdoor.in',
        userRole: 'OPERATIONS_MANAGER',
        action: 'ASSIGN_SERVICE_TEAM',
        affectedModule: 'operations',
        domainCategory: 'booking',
        targetResource: 'NXD-2026-8801 -> Team Alpha',
        ipAddress: '192.168.1.105',
        result: 'SUCCESS',
      },
      {
        id: 'aud_103',
        timestamp: new Date(Date.now() - 7200000).toISOString(),
        user: 'support@nexdoor.in',
        userRole: 'READ_ONLY',
        action: 'MUTATE_PRICING_MATRIX',
        affectedModule: 'pricing',
        domainCategory: 'authorization',
        targetResource: 'Pricing Pipeline V2',
        ipAddress: '192.168.1.120',
        result: 'DENIED',
      },
    ];
  }

  public static getInstance(): AuditRepository {
    if (!AuditRepository.instance) {
      AuditRepository.instance = new AuditRepository();
    }
    return AuditRepository.instance;
  }

  public async getLogs(domainCategory?: AuditDomainCategory): Promise<AuditLogEntry[]> {
    if (domainCategory) {
      return JSON.parse(JSON.stringify(this.logs.filter((l) => l.domainCategory === domainCategory)));
    }
    return JSON.parse(JSON.stringify(this.logs));
  }

  public async addLog(entry: AuditLogEntry): Promise<AuditLogEntry> {
    this.logs.unshift(JSON.parse(JSON.stringify(entry)));
    return entry;
  }
}
