import type { OrderStatus } from './order-lifecycle.types';

export interface GuestLookupInput {
  trackingId: string;
  phoneNumber: string;
}

export interface GuestTrackingDetails {
  orderId: string;
  trackingId: string;
  customerName: string;
  phoneNumber: string;
  serviceName: string;
  categoryName: string;
  packageName: string;
  selectedAttributes: Record<string, string>;
  scheduledDate: string;
  scheduledTime: string;
  currentStatus: OrderStatus;
  assignedTeam?: string;
  totalAmount: number;
  depositPaid: number;
  balanceDue: number;
  isBalancePaid: boolean;
  estimatedArrival?: string;
  createdAt: string;
}
