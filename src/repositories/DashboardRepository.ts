import type { ExecutiveSummaryMetrics, HealthStatusMetrics } from '../types/dashboard.types';

export class DashboardRepository {
  private static instance: DashboardRepository;

  public static getInstance(): DashboardRepository {
    if (!DashboardRepository.instance) {
      DashboardRepository.instance = new DashboardRepository();
    }
    return DashboardRepository.instance;
  }

  public async fetchExecutiveMetrics(): Promise<ExecutiveSummaryMetrics> {
    return {
      todaysBookings: 14,
      todaysRevenue: 48950,
      pendingConfirmations: 2,
      activeOrders: 5,
      completedOrders: 7,
      cancelledOrders: 0,
      pendingBalance: 12450,
      avgBookingValue: 3496,
      teamUtilizationPercent: 84,
      availableSlotsCount: 18,
      delayedOrdersCount: 1,
    };
  }

  public async fetchHealthMetrics(): Promise<HealthStatusMetrics> {
    return {
      pricingEngine: 'HEALTHY',
      availabilityEngine: 'HEALTHY',
      bookingEngine: 'HEALTHY',
      orderLifecycle: 'HEALTHY',
      database: 'HEALTHY',
      cache: 'HEALTHY',
    };
  }
}
