import type { OperationsQueueItem, OperationsMetrics } from '../../types/operations.types';

export class OperationsDashboardAggregator {
  public static aggregate(items: OperationsQueueItem[]): OperationsMetrics {
    return {
      todaysBookingsCount: items.length,
      pendingConfirmationsCount: items.filter((i) => i.currentStatus === 'CONFIRMED' && !i.assignedTeam).length,
      teamsAvailableCount: 6, // Active mobile crews
      ordersInProgressCount: items.filter(
        (i) => i.currentStatus === 'ON_THE_WAY' || i.currentStatus === 'ARRIVED' || i.currentStatus === 'SERVICE_STARTED'
      ).length,
      ordersAwaitingAssignmentCount: items.filter((i) => !i.assignedTeam).length,
      ordersAwaitingBalanceCount: items.filter((i) => i.currentStatus === 'SERVICE_COMPLETED' && i.balanceDue > 0).length,
      completedOrdersCount: items.filter((i) => i.currentStatus === 'CLOSED' || i.currentStatus === 'PAYMENT_COMPLETED').length,
      cancelledOrdersCount: items.filter((i) => i.currentStatus === 'CANCELLED').length,
      slaWarningCount: items.filter((i) => i.isSlaWarning).length,
    };
  }
}
