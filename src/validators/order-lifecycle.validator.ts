import type { TransitionOrderDTO, CollectPaymentDTO } from '../dto/order-lifecycle.dto';

export function validateTransitionOrder(dto: TransitionOrderDTO): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!dto.orderId) {
    errors.orderId = 'Order ID is required.';
  }

  if (!dto.targetStatus) {
    errors.targetStatus = 'Target status is required.';
  }

  if (!dto.performedBy || dto.performedBy.trim().length === 0) {
    errors.performedBy = 'Performed by user ID/name is required for audit logging.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateCollectPayment(dto: CollectPaymentDTO): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!dto.orderId) {
    errors.orderId = 'Order ID is required.';
  }

  if (!dto.paymentMethod) {
    errors.paymentMethod = 'Payment method is required.';
  }

  if (dto.amountCollected === undefined || dto.amountCollected <= 0) {
    errors.amountCollected = 'Amount collected must be greater than 0.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
