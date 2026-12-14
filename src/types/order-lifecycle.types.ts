export type OrderStatus =
  | 'BOOKING_CREATED'
  | 'PAYMENT_PENDING'
  | 'CONFIRMED'
  | 'TEAM_ASSIGNED'
  | 'ON_THE_WAY'
  | 'ARRIVED'
  | 'SERVICE_STARTED'
  | 'SERVICE_COMPLETED'
  | 'PAYMENT_PENDING_BALANCE'
  | 'PAYMENT_COMPLETED'
  | 'CLOSED'
  | 'CANCELLED'
  | 'ON_HOLD';

export interface TransitionRecord {
  id: string;
  orderId: string;
  fromStatus: OrderStatus;
  toStatus: OrderStatus;
  performedBy: string;
  reason?: string;
  timestamp: string;
}

export interface AuditLog {
  id: string;
  orderId: string;
  action: string;
  details: string;
  performedBy: string;
  createdAt: string;
}

export interface OrderLifecycleState {
  orderId: string;
  trackingId: string;
  customerName: string;
  currentStatus: OrderStatus;
  serviceName: string;
  totalAmount: number;
  depositPaid: number;
  balanceDue: number;
  paymentMethod?: 'CASH' | 'UPI' | 'GPAY' | 'CARD';
  createdAt: string;
  updatedAt: string;
}
