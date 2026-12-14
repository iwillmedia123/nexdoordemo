import { AuditRepository } from '../../repositories/AuditRepository';
import type { AuditLogEntry, AuditDomainCategory } from '../../types/security.types';
import type { LogAuditEventDTO } from '../../dto/security.dto';

export class AuditService {
  private repository: AuditRepository;

  constructor() {
    this.repository = AuditRepository.getInstance();
  }

  public async logEvent(dto: LogAuditEventDTO): Promise<AuditLogEntry> {
    const entry: AuditLogEntry = {
      id: `aud_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      user: dto.user,
      userRole: dto.userRole,
      action: dto.action,
      affectedModule: dto.affectedModule,
      domainCategory: dto.domainCategory,
      targetResource: dto.targetResource,
      beforeValue: dto.beforeValue,
      afterValue: dto.afterValue,
      ipAddress: dto.ipAddress || '127.0.0.1',
      result: dto.result,
    };

    return this.repository.addLog(entry);
  }

  public async getLogsByDomain(domainCategory?: AuditDomainCategory): Promise<AuditLogEntry[]> {
    return this.repository.getLogs(domainCategory);
  }
}
