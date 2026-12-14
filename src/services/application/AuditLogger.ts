import { OrderLifecycleRepository } from '../../repositories/OrderLifecycleRepository';
import type { AuditLog } from '../../types/order-lifecycle.types';

export class AuditLogger {
  private repository: OrderLifecycleRepository;

  constructor() {
    this.repository = OrderLifecycleRepository.getInstance();
  }

  public async log(orderId: string, action: string, details: string, performedBy: string): Promise<AuditLog> {
    const auditLog: AuditLog = {
      id: `audit_${Date.now()}`,
      orderId,
      action,
      details,
      performedBy,
      createdAt: new Date().toISOString(),
    };

    return this.repository.saveAuditLog(auditLog);
  }
}
