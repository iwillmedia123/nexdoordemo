import type { OrderStatus } from './order-lifecycle.types';

export interface OperationsMetrics {
  todaysBookingsCount: number;
  pendingConfirmationsCount: number;
  teamsAvailableCount: number;
  ordersInProgressCount: number;
  ordersAwaitingAssignmentCount: number;
  ordersAwaitingBalanceCount: number;
  completedOrdersCount: number;
  cancelledOrdersCount: number;
  slaWarningCount: number;
}

export interface OperationsQueueItem {
  orderId: string;
  trackingId: string;
  customerName: string;
  serviceName: string;
  packageName: string;
  currentStatus: OrderStatus;
  scheduledDate: string;
  scheduledSlotTime: string;
  totalAmount: number;
  balanceDue: number;
  assignedTeam?: string;
  slaMinutesRemaining: number;
  isSlaWarning: boolean;
}

export interface OperationsFilterOptions {
  search?: string;
  status?: OrderStatus | 'ALL';
  isSlaWarningOnly?: boolean;
}
