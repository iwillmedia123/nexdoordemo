import type { OrderLifecycleState, TransitionRecord, AuditLog, OrderStatus } from '../types/order-lifecycle.types';
import { INITIAL_MOCK_ORDERS } from '../constants/order-status.constants';

export class OrderLifecycleRepository {
  private static instance: OrderLifecycleRepository;
  private orders: OrderLifecycleState[] = [...INITIAL_MOCK_ORDERS];
  private transitions: TransitionRecord[] = [];
  private auditLogs: AuditLog[] = [];

  public static getInstance(): OrderLifecycleRepository {
    if (!OrderLifecycleRepository.instance) {
      OrderLifecycleRepository.instance = new OrderLifecycleRepository();
    }
    return OrderLifecycleRepository.instance;
  }

  public async findAllOrders(): Promise<OrderLifecycleState[]> {
    return [...this.orders];
  }

  public async findOrderById(orderId: string): Promise<OrderLifecycleState | null> {
    const order = this.orders.find((o) => o.orderId === orderId);
    return order || null;
  }

  public async updateOrderStatus(orderId: string, newStatus: OrderStatus): Promise<OrderLifecycleState> {
    const idx = this.orders.findIndex((o) => o.orderId === orderId);
    if (idx === -1) {
      throw new Error(`Order ${orderId} not found.`);
    }

    const updated = {
      ...this.orders[idx],
      currentStatus: newStatus,
      updatedAt: new Date().toISOString(),
    };

    this.orders[idx] = updated;
    return updated;
  }

  public async saveTransition(record: TransitionRecord): Promise<TransitionRecord> {
    this.transitions.unshift(record);
    return record;
  }

  public async findTransitionsByOrder(orderId: string): Promise<TransitionRecord[]> {
    return this.transitions.filter((t) => t.orderId === orderId);
  }

  public async saveAuditLog(log: AuditLog): Promise<AuditLog> {
    this.auditLogs.unshift(log);
    return log;
  }

  public async findAuditLogsByOrder(orderId: string): Promise<AuditLog[]> {
    return this.auditLogs.filter((a) => a.orderId === orderId);
  }
}
