import type { OrderStatus } from '../types/order-lifecycle.types';

export interface TransitionOrderDTO {
  orderId: string;
  targetStatus: OrderStatus;
  performedBy: string;
  reason?: string;
}

export interface CollectPaymentDTO {
  orderId: string;
  paymentMethod: 'CASH' | 'UPI' | 'GPAY' | 'CARD';
  amountCollected: number;
  performedBy: string;
}
