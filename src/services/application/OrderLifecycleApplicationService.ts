import { OrderStateMachine } from './OrderStateMachine';
import { OrderLifecycleRepository } from '../../repositories/OrderLifecycleRepository';
import type { TransitionOrderDTO, CollectPaymentDTO } from '../../dto/order-lifecycle.dto';
import type { TransitionRecord, OrderLifecycleState } from '../../types/order-lifecycle.types';
import { validateTransitionOrder, validateCollectPayment } from '../../validators/order-lifecycle.validator';
import { AuditLogger } from './AuditLogger';

export class OrderLifecycleApplicationService {
  private stateMachine: OrderStateMachine;
  private repository: OrderLifecycleRepository;
  private auditLogger: AuditLogger;

  constructor() {
    this.stateMachine = new OrderStateMachine();
    this.repository = OrderLifecycleRepository.getInstance();
    this.auditLogger = new AuditLogger();
  }

  public async transitionOrder(dto: TransitionOrderDTO, isForceOverride: boolean = false): Promise<TransitionRecord> {
    const validation = validateTransitionOrder(dto);
    if (!validation.isValid) {
      throw new Error(Object.values(validation.errors).join(' '));
    }

    return this.stateMachine.transition(
      dto.orderId,
      dto.targetStatus,
      dto.performedBy,
      dto.reason,
      isForceOverride
    );
  }

  public async collectPayment(dto: CollectPaymentDTO): Promise<OrderLifecycleState> {
    const validation = validateCollectPayment(dto);
    if (!validation.isValid) {
      throw new Error(Object.values(validation.errors).join(' '));
    }

    const order = await this.repository.findOrderById(dto.orderId);
    if (!order) {
      throw new Error(`Order ${dto.orderId} not found.`);
    }

    await this.stateMachine.transition(
      dto.orderId,
      'PAYMENT_COMPLETED',
      dto.performedBy,
      `Balance payment collected via ${dto.paymentMethod}`
    );

    await this.auditLogger.log(
      dto.orderId,
      'COLLECT_REMAINING_BALANCE',
      `Collected ₹${dto.amountCollected} via ${dto.paymentMethod}`,
      dto.performedBy
    );

    return (await this.repository.findOrderById(dto.orderId))!;
  }
}
