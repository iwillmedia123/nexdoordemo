import { OrderLifecycleRepository } from '../../repositories/OrderLifecycleRepository';
import type { OrderLifecycleState, TransitionRecord, AuditLog } from '../../types/order-lifecycle.types';

export class OrderLifecycleQueryService {
  private repository: OrderLifecycleRepository;

  constructor() {
    this.repository = OrderLifecycleRepository.getInstance();
  }

  public async getOrders(): Promise<OrderLifecycleState[]> {
    return this.repository.findAllOrders();
  }

  public async getOrderById(orderId: string): Promise<OrderLifecycleState | null> {
    return this.repository.findOrderById(orderId);
  }

  public async getTransitions(orderId: string): Promise<TransitionRecord[]> {
    return this.repository.findTransitionsByOrder(orderId);
  }

  public async getAuditLogs(orderId: string): Promise<AuditLog[]> {
    return this.repository.findAuditLogsByOrder(orderId);
  }
}
