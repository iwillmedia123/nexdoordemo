import type { OrderStatus } from '../../types/order-lifecycle.types';
import { ALLOWED_TRANSITIONS } from '../../constants/order-status.constants';

export class TransitionValidator {
  public static canTransition(currentStatus: OrderStatus, targetStatus: OrderStatus, isForceOverride: boolean = false): { isAllowed: boolean; errorReason?: string } {
    if (currentStatus === targetStatus) {
      return { isAllowed: false, errorReason: `Order is already in ${currentStatus} state.` };
    }

    if (isForceOverride) {
      return { isAllowed: true };
    }

    const allowedTargets = ALLOWED_TRANSITIONS[currentStatus] || [];
    if (!allowedTargets.includes(targetStatus)) {
      return {
        isAllowed: false,
        errorReason: `FSM Prohibited: Illegal transition from ${currentStatus} to ${targetStatus}.`,
      };
    }

    return { isAllowed: true };
  }
}
