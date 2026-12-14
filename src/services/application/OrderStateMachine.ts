import type { OrderStatus, TransitionRecord } from '../../types/order-lifecycle.types';
import { TransitionValidator } from './TransitionValidator';
import { OrderLifecycleRepository } from '../../repositories/OrderLifecycleRepository';
import { AuditLogger } from './AuditLogger';

export class OrderStateMachine {
  private repository: OrderLifecycleRepository;
  private auditLogger: AuditLogger;

  constructor() {
    this.repository = OrderLifecycleRepository.getInstance();
    this.auditLogger = new AuditLogger();
  }

  public async transition(
    orderId: string,
    targetStatus: OrderStatus,
    performedBy: string,
    reason?: string,
    isForceOverride: boolean = false
  ): Promise<TransitionRecord> {
    const order = await this.repository.findOrderById(orderId);
    if (!order) {
      throw new Error(`Order ${orderId} not found.`);
    }

    const check = TransitionValidator.canTransition(order.currentStatus, targetStatus, isForceOverride);
    if (!check.isAllowed) {
      throw new Error(check.errorReason || 'Transition prohibited by FSM rules.');
    }

    const fromStatus = order.currentStatus;
    await this.repository.updateOrderStatus(orderId, targetStatus);

    const record: TransitionRecord = {
      id: `trans_${Date.now()}`,
      orderId,
      fromStatus,
      toStatus: targetStatus,
      performedBy,
      reason,
      timestamp: new Date().toISOString(),
    };

    await this.repository.saveTransition(record);

    // Write audit log
    await this.auditLogger.log(
      orderId,
      isForceOverride ? 'FORCE_TRANSITION_OVERRIDE' : 'STATE_TRANSITION',
      `Status changed from ${fromStatus} to ${targetStatus}${reason ? ` (Reason: ${reason})` : ''}`,
      performedBy
    );

    return record;
  }
}
